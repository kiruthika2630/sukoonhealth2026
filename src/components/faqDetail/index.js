import React, { useEffect, useState } from "react";
import { getMediaDatas } from "../../api";
import { Button, Icon } from "../homeV22/ui";
import HtmlContent from "../HtmlContent";
import "../disordersLanding/landing.scss";
import "./faq.scss";

import lounge from "../../images/facilities/bengaluru-facility/residentiallounges.webp";

function attributes(record) {
  const item = record?.data ?? record;
  return item?.attributes ?? item;
}
// Each CMS topic contains numbered questions followed by rich-text answers.
function topic(record) {
  const item = record.attributes ?? record;
  const title = item.title.trim();
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const doc = new DOMParser().parseFromString(item.answer, "text/html");
  doc
    .querySelectorAll("[style]")
    .forEach((node) => node.removeAttribute("style"));
  const questions = [];
  for (const node of doc.body.children) {
    const text = node.textContent.trim().replace(/\s+/g, " ");
    if (!text && !node.querySelector("img,video,iframe")) continue;
    const prompt = text.match(/^\d+[.)]\s*(.+\?)/);
    if (prompt || !questions.length) {
      questions.push({
        id: id + "-" + questions.length,
        title: prompt ? prompt[1] : title,
        answer: "",
        search: title.toLowerCase(),
      });
    }
    const question = questions[questions.length - 1];
    question.search += " " + text.toLowerCase();
    if (!prompt) {
      question.answer += node.outerHTML;
    } else if (text.length > prompt[0].length) {
      // Some CMS paragraphs contain both the question and its answer.
      const answer = doc.createElement("p");
      answer.textContent = text.slice(prompt[0].length).trim();
      question.answer += answer.outerHTML;
    }
  }
  return {
    id,
    title,
    questions,
    category: attributes(item.faq_category)?.Title || "Other",
  };
}

function Question({ item, initial }) {
  const [open, setOpen] = useState(initial);
  return (
    <div className="question">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={item.id}
          onClick={() => setOpen(!open)}
        >
          {item.title}
          <Icon name="chevron-down" />
        </button>
      </h3>
      <div id={item.id} aria-hidden={!open} inert={open ? undefined : ""}>
        <HtmlContent as="div" content={item.answer} />
      </div>
    </div>
  );
}

export default function FaqDetailComponent() {
  const [items, setItems] = useState(null);
  const [attempt, retry] = useState(0);
  const [category, setCategory] = useState("");
  const [subject, setSubject] = useState("");
  const [selected, select] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await getMediaDatas(
          "faqs?populate=*&pagination[pageSize]=100&sort=rank:asc",
        );
        if (!cancelled) setItems(response.body?.data?.map(topic) || []);
      } catch {
        if (!cancelled) setItems([]);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  useEffect(() => {
    if (!items?.length) return;
    function followHash() {
      const slug = window.location.hash.slice(1);
      if (!slug) select("");
      if (items.some((item) => item.id === slug)) {
        const target = items.find((item) => item.id === slug);
        setCategory((previous) =>
          previous === target.category ? previous : "",
        );
        setSubject((previous) => (previous ? slug : ""));
        select(slug);
        document
          .getElementById("faq-results")
          ?.scrollIntoView({ block: "start" });
      }
    }
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, [items]);

  const term = search.trim().toLowerCase().replace(/\s+/g, " ");
  const categories = [...new Set(items?.map((item) => item.category))];
  const topics = (items || []).filter(
    (item) => !category || item.category === category,
  );
  const groups = topics
    .map((group) => ({
      ...group,
      questions: group.questions.filter((q) => q.search.includes(term)),
    }))
    .filter((group) => group.questions.length);
  const current =
    groups.find((group) => group.id === (subject || selected)) ||
    (!subject ? groups[0] : null);

  function changeTopic(id) {
    select(id);
    if (subject) setSubject(id);
    if (window.location.hash === "#" + id)
      document.getElementById("faq-results").scrollIntoView();
    else window.location.hash = id;
  }
  function reset() {
    setCategory("");
    setSubject("");
    select("");
    setSearch("");
    if (window.location.hash)
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search,
      );
  }

  return (
    <div className="sk-home faq-landing">
      <main>
        <section className="expert-banner dark">
          <picture>
            <img src={lounge} alt="" fetchpriority="high" />
          </picture>
          <div className="wrap">
            <h1>FAQs</h1>
            <p className="subtitle">We’re here to help</p>
            <div className="actions">
              <Button href="#questions" variant="light" arrow>
                Browse FAQs
              </Button>
              <Button href="#contact" variant="outline-light">
                Contact Us
              </Button>
            </div>
          </div>
        </section>
        <section className="warm" id="questions">
          <div className="wrap">
            <h2 className="heading">Frequently Asked Questions</h2>
            <div className="faq-filters">
              <div>
                <label htmlFor="faq-category">Category</label>
                <select
                  id="faq-category"
                  value={category}
                  disabled={!items?.length}
                  onChange={(event) => {
                    setCategory(event.target.value);
                    setSubject("");
                    select("");
                  }}
                >
                  <option value="">All categories</option>
                  {categories.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="faq-topic">Subcategory</label>
                <select
                  id="faq-topic"
                  value={subject}
                  disabled={!topics.length}
                  onChange={(event) => {
                    setSubject(event.target.value);
                    select(event.target.value);
                  }}
                >
                  <option value="">All subcategories</option>
                  {topics.map(({ id, title }) => (
                    <option key={id} value={id}>
                      {title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="faq-search">Search</label>
                <input
                  id="faq-search"
                  type="search"
                  placeholder="Search questions and answers"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
            </div>
            <div className="faq-summary">
              <span role="status">
                {!items
                  ? "Loading FAQs…"
                  : !items.length
                    ? "We couldn’t load the FAQs."
                    : !current
                      ? "No matching topics found."
                      : subject || groups.length === 1
                        ? "1 topic"
                        : groups.length + " topics"}
              </span>
              {items?.length === 0 ? (
                <button
                  onClick={() => {
                    setItems(null);
                    retry((n) => n + 1);
                  }}
                >
                  Try again
                </button>
              ) : (
                (category || subject || search) && (
                  <button onClick={reset}>Clear filters</button>
                )
              )}
            </div>
          </div>
        </section>
        {current && (
          <section id="faq-results" className="questions">
            <div className="wrap">
              <div className="faq-layout">
                <aside aria-label="FAQ categories">
                  <div className="eyebrow">Categories</div>
                  {groups.map((group) => (
                    <a
                      key={group.id}
                      href={"#" + group.id}
                      aria-current={current === group ? "true" : undefined}
                      onClick={(event) => {
                        if (
                          event.ctrlKey ||
                          event.metaKey ||
                          event.shiftKey ||
                          event.altKey
                        )
                          return;
                        event.preventDefault();
                        changeTopic(group.id);
                      }}
                    >
                      {group.title}
                      <span>{group.questions.length}</span>
                    </a>
                  ))}
                </aside>
                <div className="faq-panel" key={current.id}>
                  <div className="faq-title" aria-live="polite">
                    <Icon name="hospital" />
                    <div>
                      <h2>{current.title}</h2>
                      <span>
                        {current.questions.length}{" "}
                        {current.questions.length === 1
                          ? "question"
                          : "questions"}
                      </span>
                    </div>
                  </div>
                  {current.questions.map((question, index) => (
                    <Question
                      key={question.id}
                      item={question}
                      initial={index === 0}
                    />
                  ))}
                </div>
              </div>
              <div className="center">
                <Button href="/get-in-touch/" arrow>
                  Speak With Us
                </Button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
