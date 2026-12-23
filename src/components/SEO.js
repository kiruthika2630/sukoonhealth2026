// eslint-disable-next-line no-unused-vars
import React from "react";
import { toWwwCanonicalUrl } from "../utils/siteUrl";

/** Strip newlines/control chars so meta attributes stay valid HTML. */
export const sanitizeMetaContent = (value) => {
  if (value == null) return "";
  return String(value)
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const BRAND_FULL = "Sukoon Health";
const BRAND_SUFFIX_PATTERN = /\s*[\|\-–—]\s*sukoon(\s+health)?\s*$/i;
const BRAND_PREFIX_PATTERN = /^sukoon(\s+health)?\s*[\|\-–—]\s*/i;

export const resolveSeoTitle = (seoTitle, fallbackTitle) => {
  const raw =
    sanitizeMetaContent(seoTitle) ||
    sanitizeMetaContent(fallbackTitle) ||
    BRAND_FULL;

  if (!raw) return BRAND_FULL;
  if (/^sukoon(\s+health)?$/i.test(raw)) return raw;

  // Keep author-defined title format, only normalize brand separator style.
  if (BRAND_PREFIX_PATTERN.test(raw) || BRAND_SUFFIX_PATTERN.test(raw)) {
    return raw.replace(BRAND_SUFFIX_PATTERN, " | Sukoon").trim();
  }

  return raw;
};

export const Seo = (props) => {
  const { description, siteUrl, keywords, seoTitle, title, image } = props;

  const resolvedTitle = resolveSeoTitle(seoTitle, title);
  const resolvedDescription =
    sanitizeMetaContent(description) || "Sukoon Health";
  const resolvedKeywords = sanitizeMetaContent(keywords) || "Sukoon Health";
  // Always emit www canonicals (apex redirects to www).
  const resolvedSiteUrl = siteUrl ? toWwwCanonicalUrl(siteUrl) : siteUrl;
  const resolvedImage = image ? toWwwCanonicalUrl(image) : image;

  return (
    <>
      <title>{resolvedTitle}</title>
      <meta name="description" content={resolvedDescription} />
      <meta name="image" content={resolvedImage} />
      <meta name="og:description" content={resolvedDescription} />
      <meta name="og:title" content={resolvedTitle} />
      <meta name="og:site_name" content={BRAND_FULL} />
      <meta name="og:image" content={resolvedImage} />
      <meta name="og:url" content={resolvedSiteUrl} />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:url" content={resolvedSiteUrl} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={resolvedImage} />
      <meta name="keywords" content={resolvedKeywords} />
      {resolvedSiteUrl && <link rel="canonical" href={resolvedSiteUrl} />}
    </>
  );
};
