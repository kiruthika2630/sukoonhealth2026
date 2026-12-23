import React, { useRef, useState } from "react";
import { Link } from "gatsby";
import { Button, Icon } from "../homeV22/ui";
import Story, { categoryFor, path } from "./Story";
import BlogContent from "./blogContent";
import "../disordersLanding/landing.scss";
import "../mediaPage/media.scss";
import "./blog.scss";

const pageSize = 6;
function Featured({ article, feature }) {
  const body = feature?.pillar?.map((block) => block.Description?.data?.Description).join(" ");
  const text = (body?.trim() || feature?.content?.data?.content || "")
    .replace(/<[^>]*>|&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return (
    <article className="card blog-feature">
      {article.image?.url && (
        <Link to={path(article)} aria-label={article.title}>
          <img src={article.image.url} alt="" />
        </Link>
      )}
      <div>
        <span className="eyebrow">
          Latest · {article.category} · {article.updatedAt}
          {text && ` · ${Math.ceil(text.split(" ").length / 200)} min read`}
        </span>
        <h2><Link to={path(article)}>{article.title}</Link></h2>
        {text && <p>{text.split(/(?<=[.!?]) /)[0]}</p>}
        <Link className="sk-btn sk-btn--primary" to={path(article)}>
          Read Article <Icon name="arrow-right" />
        </Link>
      </div>
    </article>
  );
}

function Listing({ items, video = false, feature, children, page, setPage }) {
  const top = useRef(null);
  const lead = video ? null : items[0];
  const offset = lead ? 1 : 0;
  const total = Math.max(1, Math.ceil((items.length - offset) / pageSize));
  const start = (page - 1) * pageSize + offset;
  const label = video ? "videos" : "articles";
  const featured = page === 1 && lead;
  const pages = Array.from({ length: total }, (_, i) => i + 1).filter(
    (n) =>
      n === 1 ||
      n === total ||
      Math.abs(n - page) <= 1 ||
      (page === 1 && n === 3) ||
      (page === total && n === total - 2),
  );
  function goTo(n) {
    setPage(n);
    top.current.scrollIntoView({ block: "start" });
  }
  return (
    <section
      ref={top}
      id={video ? "pagination-section" : "main-blog-section"}
      className={video ? "warm" : ""}
    >
      <div className="wrap">
        <div className="blog-heading">
          <div>
            <span className="eyebrow">
              {video ? "Expert videos" : "Latest"}
            </span>
            <h2>
              {video
                ? "Learn about mental health with our experts"
                : "Explore recent blog posts"}
            </h2>
          </div>
          <span role="status">
            {items.length
              ? `Showing ${featured ? 1 : start + 1}–${Math.min(start + pageSize, items.length)} of ${items.length} ${items.length === 1 ? label.slice(0, -1) : label}`
              : "No matching articles"}
          </span>
        </div>
        {video && (
          <p className="subtitle">
            Recovery begins with the right knowledge. Our experts explain common
            mental health conditions in plain language.
          </p>
        )}
        {children}
        {featured && <Featured article={featured} feature={feature?.Slug === featured.Slug ? feature : null} />}
        <div className="media-stories">
          {items.slice(start, start + pageSize).map((post) => (
            <Story key={post.Slug} post={post} />
          ))}
        </div>
        {total > 1 && (
          <div
            className="controls center blog-pages"
            role="group"
            aria-label={label + " pagination"}
          >
            <Button
              variant="secondary"
              disabled={page === 1}
              aria-label={"Previous " + label}
              onClick={() => goTo(page - 1)}
            >
              <Icon name="arrow-left" />
            </Button>
            {pages.map((n, i) => (
              <React.Fragment key={n}>
                {n - pages[i - 1] > 1 && <span>…</span>}
                <button
                  type="button"
                  aria-current={page === n ? "page" : undefined}
                  onClick={() => goTo(n)}
                >
                  {n}
                </button>
              </React.Fragment>
            ))}
            <Button
              variant="secondary"
              disabled={page === total}
              aria-label={"Next " + label}
              onClick={() => goTo(page + 1)}
            >
              <Icon name="arrow-right" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export default function BlogPageComponent({ posts, categories, feature }) {
  const [page, setPage] = useState(1);
  const [videoPage, setVideoPage] = useState(1);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  const labels = new Map(
    categories.map(({ Slug, title }) => [Slug, title.trim()]),
  );
  const articles = posts
    .filter((post) => !post.knowledge_centre)
    .map((post) => ({
      ...post,
      category: categoryFor(post, labels),
    }));
  const options = new Set(labels.values());
  if (articles.some((post) => post.category === "General"))
    options.add("General");
  const results = articles.filter(
    (post) =>
      (!category || post.category === category) &&
      post.title.toLowerCase().includes(term),
  );
  const videos = posts.filter((post) => post.knowledge_centre);
  return (
    <div className="sk-home blog-landing">
      <main>
        <BlogContent />
        <Listing
          items={results}
          feature={feature}
          page={page}
          setPage={setPage}
        >
          <BlogFilters
            options={options}
            category={category}
            setCategory={(value) => {
              setCategory(value);
              setPage(1);
            }}
            search={search}
            setSearch={(value) => {
              setSearch(value);
              setPage(1);
            }}
          />
        </Listing>
        {videos.length > 0 && (
          <Listing
            items={videos}
            video
            page={videoPage}
            setPage={setVideoPage}
          />
        )}
      </main>
    </div>
  );
}

function BlogFilters({ options, category, setCategory, search, setSearch }) {
  return (
    <div className="blog-tools">
      <div className="tabs" role="group" aria-label="Article categories">
        {["", ...options].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
          >
            {name || "All"}
          </button>
        ))}
      </div>
      <input
        type="search"
        aria-label="Search articles"
        placeholder="Search articles"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {(category || search) && (
        <button
          className="reset-blog"
          type="button"
          onClick={() => {
            setCategory("");
            setSearch("");
          }}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
