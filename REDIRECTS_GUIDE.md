# 301 Redirects Setup Guide

This guide explains how to set up 301 redirects for your Gatsby site.

## Quick Start

1. **Edit `redirects.json`** - Add all your redirects in this file
2. **Run sync script** (optional): `npm run sync-redirects` - Syncs redirects to netlify.toml
3. **Test**: `npm run develop` - Visit old URLs to verify redirects work
4. **Deploy**: Redirects will work automatically on Netlify

## How It Works

The redirects are configured in two places:
1. **`redirects.json`** - Used by Gatsby during build (works in development and production)
2. **`netlify.toml`** - Used by Netlify for server-level redirects (faster, works before Gatsby loads)

## Adding Redirects

### Method 1: Using redirects.json (Recommended)

Edit `redirects.json` and add your redirects:

```json
[
  {
    "from": "/old-page",
    "to": "/new-page",
    "status": 301,
    "force": true
  },
  {
    "from": "/another-old-page",
    "to": "/another-new-page",
    "status": 301,
    "force": true
  }
]
```

**Parameters:**
- `from`: The old URL path (must start with `/`)
- `to`: The new URL path (can be relative or absolute)
- `status`: HTTP status code (301 for permanent, 302 for temporary)
- `force`: If true, redirects even if the old path exists

### Method 2: Using netlify.toml

Edit `netlify.toml` and add redirects in the `[[redirects]]` section:

```toml
[[redirects]]
  from = "/old-page"
  to = "/new-page"
  status = 301
  force = true
```

## Examples

### Redirect a single page
```json
{
  "from": "/about",
  "to": "/about-us",
  "status": 301,
  "force": true
}
```

### Redirect with query parameters
```json
{
  "from": "/blog/:slug",
  "to": "/articles/:slug",
  "status": 301,
  "force": true
}
```

### Redirect to external URL
```json
{
  "from": "/old-link",
  "to": "https://example.com/new-link",
  "status": 301,
  "force": true
}
```

### Redirect with wildcards
```json
{
  "from": "/old-blog/*",
  "to": "/blog/:splat",
  "status": 301,
  "force": true
}
```

## Testing Redirects

1. **In Development:**
   ```bash
   npm run develop
   ```
   Visit the old URL and verify it redirects.

2. **After Build:**
   ```bash
   npm run build
   npm run serve
   ```
   Test redirects locally.

3. **On Netlify:**
   - Deploy and test on the live site
   - Use browser DevTools Network tab to verify 301 status

## AWS / EC2 (nginx)

On AWS, `redirects.json` alone is **not** enough — nginx must be updated after each build.

1. Run a full build: `npm run build` (writes `public/aws-redirects.json` with Gatsby redirect rules).
2. Sync nginx redirect blocks:
   ```bash
   npm run sync-nginx-redirects
   # or: node scripts/sync-strapi-redirects.js
   ```
   This merges `redirects.json`, `public/aws-redirects.json`, and Strapi CMS redirects into `/etc/nginx/sukoon-redirects-locations.conf` and reloads nginx.

3. The deploy script runs this automatically:
   ```bash
   ./scripts/deploy-aws-ssr.sh
   ```

**Verify on production:**
```bash
curl -I https://www.sukoonhealth.com/blog/common-PTSD-symptoms-and-treatment-in-India/
# Expect: HTTP/1.1 301  Location: /blog/common-ptsd-symptoms-and-treatment-in-india/
```

Ensure your nginx `server { }` block includes:
```nginx
include /etc/nginx/sukoon-redirects-locations.conf;
```

## Important Notes

- **Trailing Slashes:** Gatsby uses trailing slashes by default. Make sure your redirect paths match your site's URL structure.
- **Order Matters:** In `netlify.toml`, more specific redirects should come before general ones.
- **Force Flag:** Use `force: true` to redirect even if the old page exists.
- **Status Codes:**
  - `301`: Permanent redirect (SEO-friendly, search engines update their index)
  - `302`: Temporary redirect (use when page might come back)

## Common Patterns

### Redirect old blog posts
```json
{
  "from": "/blog/old-post-title",
  "to": "/blog/new-post-title",
  "status": 301,
  "force": true
}
```

### Redirect category pages
```json
{
  "from": "/category/old-category",
  "to": "/services/new-category",
  "status": 301,
  "force": true
}
```

### Bulk redirects (programmatic)

For many redirects, you can generate them programmatically in `gatsby-node.js`:

```javascript
// Example: Redirect all old blog slugs to new format
const oldBlogSlugs = ['old-slug-1', 'old-slug-2'];
oldBlogSlugs.forEach(slug => {
  createRedirect({
    fromPath: `/old-blog/${slug}`,
    toPath: `/blog/${slug}`,
    isPermanent: true,
  });
});
```

## Troubleshooting

**Redirect not working?**
1. Check that paths start with `/`
2. Verify the redirect is in both `redirects.json` and `netlify.toml`
3. Clear Gatsby cache: `npm run clean && npm run build`
4. Check Netlify deploy logs for redirect errors

**Redirect loop?**
- Check that `to` path doesn't redirect back to `from` path
- Verify no conflicting redirects

**404 instead of redirect?**
- Ensure `force: true` is set
- Check that the redirect is properly formatted in JSON

