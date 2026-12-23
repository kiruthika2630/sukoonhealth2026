import React, { useState } from "react";
import { facilities } from "../content";
import { Button, Icon as Arrow } from "../../../components/homeV22/ui";
import { SectionHeading, Icon } from "../shared";

export default function FacilitySection() {
  const [tab, setTab] = useState(0);
  const [selected, setSelected] = useState(0);
  const current = facilities[tab];
  const item = current.items[selected];
  const total = current.items.length;
  function move(delta) {
    setSelected((index) => (index + delta + total) % total);
  }
  function chooseTab(index) {
    setTab(index);
    setSelected(0);
  }
  function onTabKey(event, index) {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % facilities.length;
    if (event.key === "ArrowLeft")
      next = (index + facilities.length - 1) % facilities.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = facilities.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      chooseTab(next);
      document.getElementById(`delhi-tab-${facilities[next].id}`).focus();
    }
  }
  return (
    <section
      id="facility"
      className="delhi-section warm"
      aria-labelledby="delhi-facility-title"
    >
      <div className="wrap">
        <div className="sk-fac">
          <SectionHeading
            eyebrow="Discover our spaces"
            subtitle={current.subtitle}
            id="delhi-facility-title"
            title="Explore Our State-of-the-Art Rehab Facility"
          />
          <div
            className="sk-fac__cats"
            role="tablist"
            aria-label="Explore the facility"
          >
            {facilities.map((category, index) => (
              <button
                key={category.id}
                className="sk-fac__cat"
                aria-label={category.label}
                type="button"
                role="tab"
                id={`delhi-tab-${category.id}`}
                aria-selected={tab === index}
                tabIndex={tab === index ? 0 : -1}
                aria-controls="delhi-facility-panel"
                onClick={() => chooseTab(index)}
                onKeyDown={(event) => onTabKey(event, index)}
              >
                <img src={category.items[0].image} alt="" loading="lazy" />
                <span>
                  <small>{category.items.length} spaces</small>
                  <b>{category.label}</b>
                </span>
              </button>
            ))}
          </div>
          <div
            id="delhi-facility-panel"
            role="tabpanel"
            aria-labelledby={`delhi-tab-${current.id}`}
          >
            <div
              className="tabs delhi-facility-options"
              role="group"
              aria-label={`${current.label} choices`}
            >
              {current.items.map((choice, index) => (
                <button
                  type="button"
                  key={choice.title}
                  aria-pressed={selected === index}
                  onClick={() => setSelected(index)}
                >
                  {choice.title}
                </button>
              ))}
            </div>
            <div className="sk-fac__panel">
              <div className="sk-fac__photo">
                <img
                  key={item.image}
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
                <span className="sk-pill">{current.label}</span>
              </div>
              <div className="sk-fac__content">
                <div className="eyebrow">{current.label}</div>
                <h3 aria-live="polite">{item.title}</h3>
                <p>{item.description || current.description}</p>
                {item.features && (
                  <>
                    <h4 className="eyebrow">Features &amp; Amenities</h4>
                    <ul className="sk-fac__features">
                      {item.features.map((feature) => (
                        <li key={feature}>
                          <Icon name="check" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {current.id === "rooms" && (
                  <p className="delhi-note">
                    Each room is designed in accordance with the{" "}
                    <a
                      href="https://www.psychiatry.org/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      American Psychiatric Association
                    </a>{" "}
                    guidelines and provides round-the-clock nursing care.
                  </p>
                )}
              </div>
            </div>
            <div className="controls sk-fac__nav">
              <Button
                variant="secondary"
                aria-label="Previous facility"
                onClick={() => move(-1)}
              >
                <Arrow name="arrow-left" />
              </Button>
              <span>
                {String(selected + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <Button
                variant="secondary"
                aria-label="Next facility"
                onClick={() => move(1)}
              >
                <Arrow name="arrow-right" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
