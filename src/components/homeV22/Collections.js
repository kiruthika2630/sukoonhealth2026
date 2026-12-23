import React, { useState, useRef } from "react";
import { Icon, Button, Rail, Slider, booking } from "./ui";
import content from "./content.json";
import { homeFaqArray } from "../../newDesignComponents/arrayNewData/faqArrayData";

const { quotes } = content;

export function DoctorResults({ doctors, consult, category, centres }) {
  const [detail, show] = useState(null);
  const dialog = useRef();
  function appointment(m, inDialog = false) {
    return m.book_appoinment && m.url ? (
      <Button href={m.url} arrow>
        Book Appointment
      </Button>
    ) : (
      <Button
        href={consult ? undefined : "#contact"}
        onClick={consult || (inDialog ? () => dialog.current.close() : undefined)}
        arrow
      >
        Book Appointment
      </Button>
    );
  }
  const cards = doctors.map((m) => (
    <article key={m.id} className="card doctor">
      <button
        className="profile"
        aria-label={"View profile of " + m.title}
        onClick={() => {
          show(m);
          dialog.current.showModal();
        }}
      >
        <span className="portrait">
          {m.profile?.url && (
            <img
              loading="lazy"
              src={m.profile.url}
              alt={m.title}
            />
          )}
          {m.experience > 0 && (
            <span className="chip">
              <Icon name="briefcase" />
              {m.experience} {m.experience === 1 ? "year" : "years"}
            </span>
          )}
        </span>
        <strong>{m.title}</strong>
        {centres && <span className="doctor-role">{m.designation}</span>}
        <span>{m.qualification}</span>
        {centres && (
          <span className="doctor-centres">
            {m.locations?.map(({ Slug }) => centres[Slug]).filter(Boolean).join(" · ")}
          </span>
        )}
      </button>
      {appointment(m)}
    </article>
  ));
  return (
    <>
      {category ? (
        <Rail key={category} label="experts" kind="team">{cards}</Rail>
      ) : (
        <div className="doctor-grid">{cards}</div>
      )}
      <dialog ref={dialog} aria-labelledby="profile-name" className="modal">
        <div className="bio">
          <button
            className="close"
            aria-label="Close profile"
            onClick={() => dialog.current.close()}
          >
            <Icon name="x" />
          </button>
          {detail && (
            <>
              <h3 id="profile-name">{detail.title}</h3>
              <b>{detail.designation}</b>
              <p>{detail.qualification}</p>
              <p>{detail.specialisation}</p>
              <p>{detail.bio?.replace(/<[^>]*>/g, " ")}</p>
              {appointment(detail, true)}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}

export function Experts({ groups, members, consult, id, title, description, showAll = false }) {
  const [index, select] = useState(0);
  const tabs = useRef();
  const categories = groups.filter((g) =>
    members.some((m) => m.multidisciplinary_team?.Slug === g.Slug),
  );
  if (showAll && members.length) categories.unshift({ Slug: "all", Team: "All" });
  const panelId = id ? id + "-panel" : "team";
  const group = categories[index];
  const doctors = group?.Slug === "all" ? members : members.filter(
    (m) => m.multidisciplinary_team?.Slug === group?.Slug,
  );
  function change(i) {
    select(i);
    const target = tabs.current.children[i];
    target.focus({ preventScroll: true });
    tabs.current.scrollTo({
      left:
        target.offsetLeft - (tabs.current.clientWidth - target.clientWidth) / 2,
    });
  }
  function navigate(e) {
    const next = {
      ArrowRight: (index + 1) % categories.length,
      ArrowLeft: (index + categories.length - 1) % categories.length,
      Home: 0,
      End: categories.length - 1,
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      change(next);
    }
  }
  return (
    <section id={id} className="warm experts">
      <div className="wrap">
        <div className="intro">
          <div>
            <h2>{title ?? "Our Multidisciplinary Team of Mental Health Experts"}</h2>
            <p>
              {description ?? "Led by India’s brightest minds, our teams work together within a shared framework, ensuring every aspect of your treatment is aligned towards holistic recovery."}
            </p>
          </div>
          <Button href={booking}>Book Appointment</Button>
        </div>
        {group && (
          <>
            <div
              className="tabs"
              role="tablist"
              aria-label="Expert specialties"
              ref={tabs}
            >
              {categories.map((g, i) => (
                <button
                  role="tab"
                  id={"tab-" + g.Slug}
                  key={g.Slug}
                  aria-selected={i === index}
                  tabIndex={i === index ? 0 : -1}
                  aria-controls={panelId}
                  onKeyDown={navigate}
                  onClick={() => change(i)}
                >
                  {g.Team}
                </button>
              ))}
            </div>
            <div
              id={panelId}
              role="tabpanel"
              aria-labelledby={"tab-" + group.Slug}
            >
              <DoctorResults doctors={doctors} consult={consult} category={group.Slug} />
            </div>
          </>
        )}
        <div className="center">
          <Button variant="secondary" href="/our-doctors/" arrow>
            View All
          </Button>
        </div>
      </div>
    </section>
  );
}
export function Perspectives({
  items = quotes,
  eyebrow = "Clinical perspectives",
  title = "What do Clinical Experts say about Sukoon",
  id,
}) {
  return (
    <section id={id} className="perspectives" aria-labelledby="perspectives-title">
      <div className="wrap">
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="heading" id="perspectives-title">
          {title}
        </h2>
        <div className="quote-card">
          <Slider
            items={items}
            label="testimonial"
            dots
            render={(index) => (
              <div className="quotes">
                {items.map(([text, name, org, role], i) => (
                  <figure key={name} aria-hidden={index !== i}>
                    <blockquote>&ldquo;{text}&rdquo;</blockquote>
                    <figcaption>
                      {name}
                      {(role || org) && <small>{[role, org].filter(Boolean).join(", ")}</small>}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          />
        </div>
      </div>
    </section>
  );
}
const features = [
  "weed-addiction",
  "13-astonishing-psychological-facts-about-human-behaviour",
  "landscape-of-deaddiction-therapies-in-india",
  "ketamine-therapy",
  "time-management-skills-for-indians",
];
export function Blogs({ posts }) {
  const items = features
    .map((slug) => posts.find((post) => post.Slug === slug))
    .filter(Boolean);
  return (
    <section className="blogs">
      <div className="wrap">
        <div className="eyebrow">Blogs</div>
        <h2 className="heading">
          Turning hushed conversations around mental health into dialogues open
          for all.
        </h2>
        <Slider
          label="blog"
          items={items}
          render={(index) => (
            <div className="blog-grid" key={index}>
              {items.slice(0, 3).map((_, i) => {
                const post = items[(index + i) % items.length];
                return (
                  <a
                    className="card location"
                    key={post.Slug}
                    href={"/blog/" + post.Slug + "/"}
                  >
                    {post.image?.url ? (
                      <img loading="lazy" src={post.image.url} alt="" />
                    ) : (
                      <span className="fallback">Sukoon Health</span>
                    )}
                    <h3>{post.title}</h3>
                    <strong>
                      Read More <Icon name="arrow-right" />
                    </strong>
                  </a>
                );
              })}
            </div>
          )}
        />
      </div>
    </section>
  );
}
export function Faq({ items = homeFaqArray, id, footer }) {
  const [active, set] = useState(null);
  return (
    <section id={id} className="questions warm">
      <div className="wrap">
        <h2 className="heading">Frequently Asked Questions</h2>
        {items.map(({ id, attributes: { title, answer } }) => {
          const open = active === id;
          return (
            <div key={id} className="question">
              <h3>
                <button
                  aria-expanded={open}
                  aria-controls={"answer-" + id}
                  onClick={() => set(open ? null : id)}
                >
                  {title}
                  <Icon name="chevron-down" />
                </button>
              </h3>
              <div
                id={"answer-" + id}
                aria-hidden={!open}
                inert={open ? undefined : ""}
              >
                {answer.startsWith("<") ? (
                  <div dangerouslySetInnerHTML={{ __html: answer }} />
                ) : (
                  <div><p>{answer}</p></div>
                )}
              </div>
            </div>
          );
        })}
        <div className="center">
          {footer ?? (
            <Button href="/faqs/" variant="ghost" arrow>
              View All
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
