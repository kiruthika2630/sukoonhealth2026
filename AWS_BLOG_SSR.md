# AWS: Blog SSR (Server-Side Rendering)

Blog pages (`/blog/` and `/blog/:slug/`) use Gatsby `getServerData` and are rendered **on each request** by a Node.js process. They do **not** work if you only upload the `public/` folder to S3 or serve static files from nginx without a Gatsby SSR backend.

This guide matches the **EC2 + nginx** setup used by `scripts/sync-strapi-redirects.js` (`/var/www/sukoon-frontend`).

## Architecture

```
Browser → nginx (443)
            ├─ /blog/*     → proxy → gatsby serve :9000  (SSR, fresh Strapi data)
            └─ everything else → /var/www/sukoon-frontend/public/  (static SSG)
```

## 1. Server prerequisites

- Node.js 18+
- nginx
- Full app directory on the server (not only `public/`):
  - `public/`, `.cache/`, `node_modules/`, `package.json`, `.env`

## 2. Environment variables on EC2

Create `/var/www/sukoon-frontend/.env`:

```bash
STRAPI_API_URL=https://api.sukoonhealth.com
STRAPI_ACCESS_TOKEN=your_token_here
NODE_ENV=production
```

`getServerData` runs on the server and reads `STRAPI_API_URL` / `STRAPI_ACCESS_TOKEN` (not only `GATSBY_*`).

## 3. Build and start SSR service

On the server (or in CI, then rsync the full tree):

```bash
cd /var/www/sukoon-frontend
npm install --legacy-peer-deps
npm run build
sudo cp scripts/systemd/gatsby-ssr.service /etc/systemd/system/sukoon-gatsby-ssr.service
sudo systemctl daemon-reload
sudo systemctl enable --now sukoon-gatsby-ssr
```

Verify:

```bash
curl -I http://127.0.0.1:9000/blog/
```

## 4. nginx: proxy `/blog` to Gatsby

```bash
sudo cp scripts/nginx/sukoon-blog-ssr.conf /etc/nginx/conf.d/
sudo nginx -t && sudo systemctl reload nginx
```

The `^~ /blog` location must be loaded **before** any catch-all `try_files` that serves `public/blog/index.html`, otherwise nginx will return a stale static file and SSR will never run.

## 5. Deploy updates

After each release:

```bash
cd /var/www/sukoon-frontend
git pull   # or your deploy artifact
npm install --legacy-peer-deps
npm run build
sudo systemctl restart sukoon-gatsby-ssr
```

Or use `scripts/deploy-aws-ssr.sh`.

## S3 + CloudFront only?

Gatsby SSR **cannot** run on pure S3 static hosting. Options:

1. **Add an EC2/ECS origin** for `/blog/*` (this guide), or
2. **Switch blog pages to client-side fetch** (works on static hosting; content loads in the browser after HTML shell).

## Netlify vs AWS

`gatsby-plugin-netlify` and `@netlify/plugin-gatsby` in `netlify.toml` are for Netlify only. On AWS they are unused and can be ignored. Blog SSR on AWS depends on `gatsby serve` + nginx as described above.

## Local development

```bash
npm run develop   # GATSBY_DEV_SSR=true is set in package.json
```

Test production SSR locally:

```bash
npm run build
npm run start:ssr
# open http://localhost:9000/blog/
```
