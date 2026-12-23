import React, { useEffect, useRef, useState } from "react";
import { graphql, Link, useStaticQuery } from "gatsby";
import HtmlContent from "../HtmlContent";
import { Button, Icon, booking } from "../homeV22/ui";
import Story, { categoryFor } from "../blog/Story";
import "../disordersLanding/landing.scss";
import "../mediaPage/media.scss";
import "../blog/blog.scss";
import "./article.scss";

function sectionsFor(post) {
  const sections = [];
  const used = new Set();
  function add(slug, title, html, takeaway = false) {
    if (!title && !html?.trim()) return;
    const base = slug?.trim() || "article-section";
    let id = base;
    let suffix = 2;
    while (used.has(id)) id = base + "-" + suffix++;
    used.add(id);
    sections.push({ id, title, html, takeaway });
  }
  const highlights = post.keytakeaways_description?.data?.keytakeaways_description;
  if (post.keytakeaways && highlights?.trim()) {
    add("root-key-takeaways", "Key Takeaways", highlights, true);
  }
  const body = post.content?.data?.content;
  if (post.pillar?.length && (post.isPillar || !body?.trim())) {
    post.pillar.forEach((part) => add(part.Slug, part.Title, part.Description?.data?.Description));
  } else {
    add("article-body", "", body);
  }
  return sections;
}

function Contents({ sections }) {
  const [current, setCurrent] = useState(sections[0].id);
  const menu = useRef(null);
  const active = useRef(null);
  useEffect(() => {
    const blocks = sections.map(({ id }) => document.getElementById(id)).filter(Boolean);
    function update() {
      const visible = blocks.filter((block) => block.getBoundingClientRect().top <= 190);
      setCurrent((visible[visible.length - 1] || blocks[0])?.id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);
  useEffect(() => {
    const link = active.current;
    if (!link) return;
    const list = link.parentElement;
    if (link.offsetTop < list.scrollTop || link.offsetTop + link.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = link.offsetTop;
    }
  }, [current]);
  function links(compact) {
    return (
      <nav aria-label="Article contents">
        {sections.map(({ id, title }) => (
          <a key={id} href={"#" + encodeURIComponent(id)}
            ref={!compact && current === id ? active : null}
            aria-current={current === id ? "location" : undefined}
            onClick={() => { if (compact) menu.current.open = false; }}>
            {title}
          </a>
        ))}
      </nav>
    );
  }
  return (
    <aside className="article-index">
      <div>
        <h3>In this article</h3>
        {links(false)}
      </div>
      <details ref={menu}>
        <summary>In this article <Icon name="chevron-down" /></summary>
        {links(true)}
      </details>
    </aside>
  );
}

function ArticleHeader({ post, category, sections }) {
  const video = post.youtube_url?.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?.*?v=|embed\/|shorts\/|live\/))([\w-]{11})/i)?.[1];
  const text = sections.map(({ html }) => html).join(" ").replace(/<[^>]*>|&nbsp;/gi, " ").trim();
  const minutes = text && Math.ceil(text.split(/\s+/).length / 200);
  const image = post.image?.url || post.mobile_image?.url;
  return (
    <section className="warm article-header">
      <div className="wrap">
        <div className="article-title">
          <Link className="blog-read" to="/blog/"><Icon name="arrow-left" /> Back to blog</Link>
          <span className="eyebrow">{video ? "Expert video" : category}</span>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span><Icon name="calendar" /> Updated {post.updatedAt}</span>
            {minutes && <span><Icon name="clock" /> {minutes} min read</span>}
          </div>
        </div>
        {video ? (
          <iframe src={"https://www.youtube.com/embed/" + video} title={post.title}
            allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : image && (
          <picture>
            {post.mobile_image?.url && <source media="(max-width: 767px)" srcSet={post.mobile_image.url} />}
            <img src={image} alt="" fetchpriority="high" />
          </picture>
        )}
      </div>
    </section>
  );
}

export default function Article({ post }) {
  const { posts, categories } = useStaticQuery(graphql`
    query BlogArticleSuggestions {
      categories: allStrapiBlogCategory { nodes { Slug title } }
      posts: allStrapiBlog(sort: { updatedAt: DESC }) {
        nodes {
          Slug
          title
          knowledge_centre
          image { url }
          updatedAt(formatString: "D MMM YYYY")
          blog_category { Slug }
        }
      }
    }
  `);
  const labels = new Map(categories.nodes.map(({ Slug, title }) => [Slug, title.trim()]));
  const category = categoryFor(post, labels);
  const suggestions = posts.nodes
    .filter((item) => item.Slug && item.Slug !== post.Slug && !item.knowledge_centre && item.image?.url)
    .map((item) => ({ ...item, category: categoryFor(item, labels) }))
    .sort((a, b) => Number(b.category === category) - Number(a.category === category))
    .slice(0, 3);
  const sections = sectionsFor(post);
  const headings = sections.filter(({ title }) => title);
  return (
    <div className="sk-home blog-landing blog-article">
      <main>
        <article key={post.Slug}>
          <ArticleHeader post={post} category={category} sections={sections} />
          <section>
            <div className="wrap article-layout">
              {headings.length > 1 && <Contents sections={headings} />}
              <div className="article-copy">
                {sections.map(({ id, title, html, takeaway }) => (
                  <div key={id} id={id} className={takeaway ? "takeaways warm" : undefined}>
                    {title && <h2>{title}</h2>}
                    <HtmlContent as="div" className="article-text" content={html} />
                  </div>
                ))}
                <div className="article-actions">
                  <Button href={booking} arrow>Book Appointment</Button>
                  <a href="https://www.instagram.com/sukoonhealth/" aria-label="Sukoon on Instagram"><Icon name="instagram" /></a>
                  <a href="https://www.facebook.com/sukoonhealth/" aria-label="Sukoon on Facebook"><Icon name="facebook" /></a>
                </div>
              </div>
            </div>
          </section>
        </article>
        {suggestions.length > 0 && (
          <section className="warm">
            <div className="wrap">
              <div className="blog-heading">
                <h2>More articles</h2>
                <Link className="blog-read" to="/blog/">View all articles <Icon name="arrow-right" /></Link>
              </div>
              <div className="media-stories">
                {suggestions.map((item) => <Story key={item.Slug} post={item} />)}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
