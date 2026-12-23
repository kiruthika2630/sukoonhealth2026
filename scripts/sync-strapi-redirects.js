#!/usr/bin/env node
/**
 * sync-strapi-redirects.js
 *
 * Generates nginx `location =` redirect blocks and reloads nginx.
 * Merges (highest priority first):
 *   1. redirects.json (repo legacy URL map)
 *   2. public/aws-redirects.json (Gatsby build output, incl. blog slug casing)
 *   3. Strapi CMS Redirect entries
 *
 * Usage (manual, on EC2 after deploy):
 *   node /var/www/sukoon-frontend/scripts/sync-strapi-redirects.js
 *
 * Cron (every 15 minutes, as root or user with sudo NOPASSWD for nginx reload):
 *   *\/15 * * * * node /var/www/sukoon-frontend/scripts/sync-strapi-redirects.js >> /var/log/sukoon-redirects.log 2>&1
 *
 * Optional env vars (read from /var/www/sukoon-frontend/.env):
 *   STRAPI_API_URL, STRAPI_ACCESS_TOKEN — for CMS-managed redirects
 *   NGINX_REDIRECTS_CONF — default /etc/nginx/sukoon-redirects-locations.conf
 */

'use strict';

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const crypto = require('crypto');
const {
  loadRedirectsJson,
  loadAwsRedirectsJson,
  mergeRedirects,
  generateNginxConf,
} = require('./nginx-redirect-utils');

const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[key]) process.env[key] = val;
  }
}

const STRAPI_URL = (process.env.STRAPI_API_URL || '').replace(/\/$/, '');
const STRAPI_TOKEN = process.env.STRAPI_ACCESS_TOKEN || process.env.STRAPI_TOKEN || '';
const NGINX_CONF =
  process.env.NGINX_REDIRECTS_CONF || '/etc/nginx/sukoon-redirects-locations.conf';
const PAGE_SIZE = 100;
const ROOT_DIR = path.join(__dirname, '..');
const DRY_RUN = process.env.NGINX_REDIRECTS_DRY_RUN === '1';

function get(url, token) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    const req = client.get(
      url,
      {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 15000,
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => {
          if (res.statusCode !== 200) {
            return reject(new Error(`HTTP ${res.statusCode} from ${url}`));
          }
          try {
            resolve(JSON.parse(body));
          } catch (e) {
            reject(new Error(`Invalid JSON from ${url}: ${e.message}`));
          }
        });
      }
    );
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timed out'));
    });
  });
}

async function fetchAllRedirects() {
  const redirects = [];
  let page = 1;
  while (true) {
    const url = `${STRAPI_URL}/api/redirects?populate=*&pagination[page]=${page}&pagination[pageSize]=${PAGE_SIZE}&publicationState=live`;
    const data = await get(url, STRAPI_TOKEN);
    const items = data?.data || [];
    for (const item of items) {
      const attrs = item.attributes || item;
      redirects.push({
        from: attrs.from,
        to: attrs.to,
        permanent: attrs.permanent !== false,
        source: 'strapi',
      });
    }
    const pagination = data?.meta?.pagination || {};
    if (!pagination.pageCount || page >= pagination.pageCount) break;
    page++;
  }
  return redirects;
}

(async () => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] sync-strapi-redirects: starting`);

  const staticFromJson = loadRedirectsJson(ROOT_DIR);
  const staticFromBuild = loadAwsRedirectsJson(ROOT_DIR);
  console.log(
    `[sync-redirects] Loaded ${staticFromJson.length} redirect(s) from redirects.json`
  );
  console.log(
    `[sync-redirects] Loaded ${staticFromBuild.length} redirect(s) from public/aws-redirects.json`
  );

  let strapiRedirects = [];
  if (STRAPI_URL && STRAPI_TOKEN) {
    try {
      strapiRedirects = await fetchAllRedirects();
      console.log(`[sync-redirects] Fetched ${strapiRedirects.length} redirect(s) from Strapi`);
    } catch (err) {
      console.warn(
        `[sync-redirects] Strapi fetch failed (continuing with static redirects): ${err.message}`
      );
    }
  } else {
    console.warn(
      '[sync-redirects] STRAPI_API_URL/STRAPI_ACCESS_TOKEN not set — skipping CMS redirects'
    );
  }

  const redirects = mergeRedirects([staticFromJson, staticFromBuild, strapiRedirects]);

  if (redirects.length === 0) {
    console.error('[sync-redirects] ERROR: No redirects found to apply.');
    process.exit(1);
  }

  console.log(`[sync-redirects] Applying ${redirects.length} merged redirect(s)`);
  const conf = generateNginxConf(redirects, {
    generatedBy: 'sync-strapi-redirects.js',
  });

  const newHash = crypto.createHash('md5').update(conf).digest('hex');
  let oldHash = '';
  try {
    const existing = fs.readFileSync(NGINX_CONF, 'utf-8');
    oldHash = crypto.createHash('md5').update(existing).digest('hex');
  } catch {
    // File doesn't exist yet — treat as changed
  }

  if (newHash === oldHash) {
    console.log('[sync-redirects] No changes detected — nginx reload skipped');
    process.exit(0);
  }
  console.log(`[sync-redirects] Changes detected (${redirects.length} redirect(s)) — updating nginx`);

  if (DRY_RUN) {
    const dryRunOut = path.join(ROOT_DIR, 'public', 'nginx-redirects-locations.conf');
    fs.mkdirSync(path.dirname(dryRunOut), { recursive: true });
    fs.writeFileSync(dryRunOut, conf, 'utf-8');
    console.log(`[sync-redirects] DRY RUN — wrote ${dryRunOut}`);
    process.exit(0);
  }

  const tmpFile = `${NGINX_CONF}.tmp`;
  try {
    fs.writeFileSync(tmpFile, conf, 'utf-8');
    fs.renameSync(tmpFile, NGINX_CONF);
    console.log(`[sync-redirects] Wrote ${NGINX_CONF}`);
  } catch (err) {
    console.error(`[sync-redirects] ERROR writing nginx conf: ${err.message}`);
    console.error('  → Run the script as root or grant sudo NOPASSWD for nginx operations.');
    process.exit(1);
  }

  try {
    execSync('nginx -t 2>&1', { stdio: 'pipe' });
  } catch (err) {
    console.error(`[sync-redirects] nginx -t FAILED — reverting:\n${err.stdout?.toString()}`);
    try {
      fs.unlinkSync(NGINX_CONF);
    } catch {}
    process.exit(1);
  }

  try {
    execSync('systemctl reload nginx', { stdio: 'pipe' });
    console.log(`[sync-redirects] nginx reloaded — ${redirects.length} redirect(s) active`);
  } catch (err) {
    console.error(`[sync-redirects] ERROR reloading nginx: ${err.message}`);
    process.exit(1);
  }

  console.log('[sync-redirects] done');
})();
