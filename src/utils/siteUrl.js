/**
 * Canonical / SEO URL helpers.
 * Apex (sukoonhealth.com) 301s to www — keep tags aligned with www.
 */

export const SITE_ORIGIN_WWW = "https://www.sukoonhealth.com";

/**
 * Rewrite sukoonhealth.com → www.sukoonhealth.com (http/https, with or without www).
 * Leaves non-Sukoon URLs unchanged. Empty/null stays empty/null.
 */
export const toWwwCanonicalUrl = (url) => {
  if (url == null) return url;
  const raw = String(url).trim();
  if (!raw) return raw;
  return raw.replace(
    /^https?:\/\/(www\.)?sukoonhealth\.com/i,
    SITE_ORIGIN_WWW
  );
};

/** Compare SEO records ignoring apex vs www and trailing slashes. */
export const normalizeSeoUrl = (value) =>
  toWwwCanonicalUrl(value || "")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\/+$/, "");

export const seoUrlsMatch = (a, b) =>
  Boolean(a || b) && normalizeSeoUrl(a) === normalizeSeoUrl(b);
