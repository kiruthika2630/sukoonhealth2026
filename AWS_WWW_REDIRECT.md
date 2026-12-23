# AWS: Redirect sukoonhealth.com → www.sukoonhealth.com

Visitors should always land on `https://www.sukoonhealth.com/`. Apply **one** of the options below on your AWS stack (depends how the site is served).

## Option A — nginx on EC2 (recommended if you use `sync-strapi-redirects.js`)

1. Copy the apex redirect config to the server:

   ```bash
   sudo cp /var/www/sukoon-frontend/scripts/nginx/sukoon-apex-to-www.conf /etc/nginx/conf.d/
   ```

2. If your Let's Encrypt cert lives under a different path (e.g. `www.sukoonhealth.com`), edit the `ssl_certificate` lines in that file.

3. Test and reload:

   ```bash
   sudo nginx -t && sudo systemctl reload nginx
   ```

4. Verify:

   ```bash
   curl -I https://sukoonhealth.com/
   # Expect: HTTP/2 301  Location: https://www.sukoonhealth.com/
   ```

This file is **separate** from `/etc/nginx/sukoon-redirects-locations.conf` (Strapi path redirects). Both can coexist.

## Option B — CloudFront in front of S3 or an origin

1. Add `sukoonhealth.com` as an **alternate domain name** on the CloudFront distribution.
2. Create a **CloudFront Function** (viewer request) using `scripts/cloudfront/apex-to-www.js`.
3. Publish the function and attach it to the default behavior (viewer request).
4. Ensure DNS for `sukoonhealth.com` points at CloudFront (ALIAS/ANAME or CNAME per AWS docs).

## Option C — Application Load Balancer

Add a listener rule (priority before the default):

- **If** host header is `sukoonhealth.com`
- **Then** redirect to `https://www.sukoonhealth.com#{path}` with status `HTTP_301`

## DNS

Both hostnames must resolve to your AWS endpoint:

| Host | Typical record |
|------|----------------|
| `www.sukoonhealth.com` | CNAME → CloudFront or ALB |
| `sukoonhealth.com` (apex) | ALIAS/A to CloudFront or ALB |

## Canonical URL in Gatsby

`gatsby-config.js` uses `siteUrl: "https://www.sukoonhealth.com/"` so sitemaps and metadata match the www domain after redirect.
