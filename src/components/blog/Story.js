import React, { useState } from "react";
import { Link } from "gatsby";
import { Icon } from "../homeV22/ui";

// These two posts lack a CMS category. Prefer the CMS when it is populated.
const fallbackCategory = {
  "separation-anxiety-disorder-in-india": "anxiety-disorders",
  "alcohol-dependence-syndrome-in-india": "alcohol-addiction",
};
export function path(post) {
  return (
    "/" +
    (post.knowledge_centre ? "video" : "blog") +
    "/" +
    post.Slug.toLowerCase() +
    "/"
  );
}

export function categoryFor(post, labels) {
  return labels.get(post.blog_category?.Slug || fallbackCategory[post.Slug]) || "General";
}

export default function Story({ post }) {
  const href = path(post);
  const video = post.knowledge_centre;
  const url = "https://www.sukoonhealth.com" + href;
  const [copied, setCopied] = useState(false);
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: post.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch (error) {
      if (error.name !== "AbortError") window.prompt("Copy this link", url);
    }
  }
  return (
    <article className="card blog-card">
      <Link className="talk-cover" to={href} aria-label={post.title}>
        {post.image?.url && <img src={post.image.url} alt="" loading="lazy" />}
        {video && (
          <span className="disk">
            <Icon name="play" />
          </span>
        )}
      </Link>
      <div className="blog-meta">
        <span className="eyebrow">
          {video ? "Expert video" : post.category} · {post.updatedAt}
        </span>
        <button
          type="button"
          onClick={share}
          aria-label={copied ? "Link copied" : "Share " + post.title}
          title={copied ? "Link copied" : "Share or copy link"}
        >
          {copied ? (
            <Icon name="check-circle" />
          ) : (
            <svg
              className="icon"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.7"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="5" r="3" />
              <circle cx="18" cy="19" r="3" />
              <path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" />
            </svg>
          )}
        </button>
        <a
          href={
            "https://www.facebook.com/sharer/sharer.php?u=" +
            encodeURIComponent(url)
          }
          target="_blank"
          rel="noreferrer"
          aria-label={"Share on Facebook: " + post.title}
        >
          <Icon name="facebook" />
        </a>
      </div>
      <h3>
        <Link to={href}>{post.title}</Link>
      </h3>
      <Link className="blog-read" to={href}>
        {video ? "Watch Full Video" : "Read More"} <Icon name="arrow-right" />
      </Link>
    </article>
  );
}

