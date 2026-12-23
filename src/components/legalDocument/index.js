import React, { useEffect, useRef, useState } from "react";
import { Link } from "gatsby";
import { Icon } from "../homeV22/ui";
import "../disordersLanding/landing.scss";
import "./legal.scss";

export default function LegalDocument({ title, related, intro, sections }) {
  const [current, setCurrent] = useState("introduction");
  const article = useRef(null);
  const menu = useRef(null);
  const entries = [{ id: "introduction", title: "Introduction" }, ...sections];

  useEffect(() => {
    const blocks = Array.from(article.current.children);
    function update() {
      const active = blocks.filter((block) => block.getBoundingClientRect().top <= 190);
      setCurrent(active.at(-1)?.id || "introduction");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const links = (
    <div className="legal-links">
      {entries.map(({ title, id }, index) => (
        <a key={id} href={"#" + id}
          aria-current={id === current ? "location" : undefined}
          onClick={() => { menu.current.open = false; }}>
          <span aria-hidden="true">{index ? String(index).padStart(2, "0") : <Icon name="shield" />}</span>
          {title}
        </a>
      ))}
    </div>
  );

  return (
    <div className="sk-home legal-page">
      <main>
        <section className="expert-banner dark">
          <div className="wrap">
            <div>
              <span className="eyebrow">Sukoon Health · Legal information</span>
              <h1>{title}</h1>
            </div>
            <Link className="sk-btn sk-btn--outline-light" to={related.path}>
              {related.title} <Icon name="arrow-right" />
            </Link>
          </div>
        </section>
        <section aria-label={title}>
          <div className="wrap legal-layout">
            <aside aria-label="Table of contents">
              <div className="desktop-index">
                <div className="eyebrow">On this page</div>
                {links}
              </div>
              <details ref={menu}>
                <summary>On this page <Icon name="chevron-down" /></summary>
                {links}
              </details>
            </aside>
            <article ref={article}>
              <div id="introduction" tabIndex={-1}>
                <h2>Introduction</h2>
                {intro}
              </div>
              {sections.map(({ title, id, body }, index) => (
                <div id={id} key={id} tabIndex={-1}>
                  <h2>{index + 1}. {title}</h2>
                  {body}
                </div>
              ))}
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
