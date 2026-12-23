import React from "react";

/**
 * Renders trusted CMS HTML in both SSR and the browser.
 * Prefer this over Interweave/Markup for SEO-critical content — Interweave
 * returns empty markup when `document` is unavailable during Gatsby SSR.
 */
export default function HtmlContent({
  content = "",
  as: Tag = "span",
  className,
  ...rest
}) {
  if (!content) return null;
  return (
    <Tag
      className={className}
      dangerouslySetInnerHTML={{ __html: content }}
      {...rest}
    />
  );
}
