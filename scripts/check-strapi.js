#!/usr/bin/env node

/**
 * Pre-build script to verify Strapi endpoints used by gatsby-source-strapi.
 * The plugin always calls content-type-builder before fetching collections;
 * checking only /api/blogs misses the 524 timeout that breaks production builds.
 */

require('dotenv').config();

const https = require('https');
const http = require('http');

const STRAPI_URL = (process.env.STRAPI_API_URL || 'https://sukoon-backend-tr0r.onrender.com').replace(/\/$/, '');
const STRAPI_TOKEN =
  process.env.STRAPI_ACCESS_TOKEN || process.env.STRAPI_TOKEN || '';
const MAX_RETRIES = 3;
const RETRY_DELAY = 5000;
const REQUEST_TIMEOUT_MS = 30000;

function requestStrapi(path, { requireAuth = false, label, retries = MAX_RETRIES } = {}) {
  return new Promise((resolve, reject) => {
    const client = STRAPI_URL.startsWith('https') ? https : http;
    const url = new URL(`${STRAPI_URL}${path}`);

    console.log(`Checking ${label || path} at ${url.href}...`);

    const headers = {};
    if (STRAPI_TOKEN) {
      headers.authorization = `Bearer ${STRAPI_TOKEN}`;
    } else if (requireAuth) {
      reject(new Error('STRAPI_ACCESS_TOKEN is not set (required for content-type-builder)'));
      return;
    }

    let settled = false;

    const retryOrReject = (err) => {
      if (settled) return;
      if (retries > 0) {
        settled = true;
        console.log(
          `✗ ${label || path}: ${err.message}, retrying in ${RETRY_DELAY / 1000}s... (${MAX_RETRIES - retries + 1}/${MAX_RETRIES})`
        );
        setTimeout(() => {
          requestStrapi(path, { requireAuth, label, retries: retries - 1 })
            .then(resolve)
            .catch(reject);
        }, RETRY_DELAY);
        return;
      }
      settled = true;
      reject(err);
    };

    const req = client.get(url, { headers }, (res) => {
      res.resume();

      if (settled) return;

      if (res.statusCode >= 200 && res.statusCode < 300) {
        settled = true;
        console.log(`✓ ${label || path} responded with ${res.statusCode}`);
        resolve(true);
        return;
      }

      if (res.statusCode === 401 || res.statusCode === 403) {
        if (settled) return;
        settled = true;
        const hint =
          res.statusCode === 403
            ? ' Enable Content-Type Builder read permissions on your Strapi API token (Settings → API Tokens → Custom).'
            : '';
        reject(new Error(`${label || path} returned ${res.statusCode}.${hint}`));
        return;
      }

      if (res.statusCode >= 500 || res.statusCode === 524) {
        retryOrReject(
          new Error(`${label || path} returned status ${res.statusCode}`)
        );
        return;
      }

      retryOrReject(new Error(`${label || path} returned status ${res.statusCode}`));
    });

    req.on('error', (err) => {
      retryOrReject(err);
    });

    req.setTimeout(REQUEST_TIMEOUT_MS, () => {
      req.destroy();
      retryOrReject(
        new Error(
          `Request timed out after ${REQUEST_TIMEOUT_MS / 1000}s (Gatsby often fails with Cloudflare 524 when this endpoint is slow)`
        )
      );
    });
  });
}

async function runChecks() {
  await requestStrapi('/api/blogs?pagination[pageSize]=1', {
    label: 'blogs',
  });
  await requestStrapi('/api/content-type-builder/content-types', {
    requireAuth: true,
    label: 'content-type-builder/content-types',
  });
}

runChecks()
  .then(() => {
    console.log('Strapi API checks passed. Proceeding with build...');
    process.exit(0);
  })
  .catch((err) => {
    console.error('\nStrapi API check failed:', err.message);
    console.error('\nGatsby build will fail at gatsby-source-strapi sourceNodes without this endpoint.');
    console.error('Common fixes:');
    console.error('  1. Strapi admin → Settings → API Tokens → Custom → enable Content-Type Builder read access.');
    console.error('  2. Restart Strapi / check server CPU and database (origin may be too slow for Cloudflare).');
    console.error('  3. For deploy builds, set STRAPI_API_URL to the origin host (bypass Cloudflare) if api.sukoonhealth.com times out.');
    console.error('  4. On Render free tier, wake the service and retry.');
    process.exit(1);
  });
