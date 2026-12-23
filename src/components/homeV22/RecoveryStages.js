import React, { useRef, useState } from "react";
import { Button, Icon } from "./ui";
import "../../styles/therapyStages.css";

import sukoonLogo from "../../images/chattarpur-location/sukoon-green.png";
import d2rLogo from "../../images/chattarpur-location/d2r.svg";

export function D2RBadge() {
  return (
    <div className="recovery-logos">
      <img src={sukoonLogo} alt="Sukoon" width="640" height="187" />
      <span aria-hidden="true" />
      <img src={d2rLogo} alt="D2R+ Detox to Relapse-Free" width="720" height="360" />
    </div>
  );
}

const number = (value) => String(value).padStart(2, "0");

export default function RecoveryStages({ stages, label }) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const stage = stages[active];
  const count = number(active + 1) + " / " + number(stages.length);

  function select(index) {
    setActive(index);
    tabs.current[index].focus({ preventScroll: true });
  }

  function handleKey(event) {
    const target = {
      ArrowLeft: (active + stages.length - 1) % stages.length,
      ArrowRight: (active + 1) % stages.length,
      Home: 0,
      End: stages.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target);
  }

  return (
    <>
      <div
        className="stage-bar"
        style={{ "--stage-count": stages.length }}
        role="tablist"
        aria-label={label}
        onKeyDown={handleKey}
      >
        <div className="stage-rail" aria-hidden="true">
          <i style={{ width: (active / (stages.length - 1)) * 100 + "%" }} />
        </div>
        {stages.map(({ name, short }, index) => (
          <button
            key={name}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            aria-label={name + ", " + short}
            id={"therapy-tab-" + index}
            aria-controls="therapy-stage-panel"
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            className={"stage-step" + (index < active ? " is-done" : "")}
            onClick={() => setActive(index)}
          >
            <span className="stage-dot">{number(index + 1)}</span>
            <b>{name}</b>
            <small>{short}</small>
          </button>
        ))}
      </div>
      <div
        id="therapy-stage-panel"
        role="tabpanel"
        aria-labelledby={"therapy-tab-" + active}
        tabIndex={0}
      >
        <article className="stage-panel" key={stage.name}>
          <div className="eyebrow">Stage {count}</div>
          <h3>
            {stage.name}
            {stage.headingSuffix ?? " Phase"}
          </h3>
          <p>{stage.description}</p>
          <ul>
            {stage.items.map((item) => (
              <li key={item}>
                <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m4 12 5 5 11-11" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <div className="stage-nav">
            <Button
              size="sm"
              variant="secondary"
              disabled={active === 0}
              onClick={() => select(active - 1)}
            >
              <Icon name="arrow-left" /> Previous
            </Button>
            <span className="stage-count">{count}</span>
            <Button
              size="sm"
              arrow
              disabled={active === stages.length - 1}
              onClick={() => select(active + 1)}
            >
              Next stage
            </Button>
          </div>
        </article>
      </div>
    </>
  );
}
