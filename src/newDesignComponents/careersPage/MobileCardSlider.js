import React, { Children, useId, useRef, useState } from "react";
import "./mobileSlider.css";

export default function MobileCardSlider({ children, label, variant }) {
  const cards = Children.toArray(children);
  const track = useRef(null);
  const trackId = useId();
  const [active, setActive] = useState(0);

  const goTo = (index) => {
    const node = track.current;
    const slide = node?.children[index];
    if (!slide) return;
    node.scrollTo({
      left: slide.offsetLeft - node.children[0].offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  const onScroll = () => {
    const node = track.current;
    if (!node || node.children.length < 2) return;
    const step = node.children[1].offsetLeft - node.children[0].offsetLeft;
    if (step > 0) setActive(Math.max(0, Math.min(cards.length - 1, Math.round(node.scrollLeft / step))));
  };

  const onKeyDown = (event) => {
    if (!window.matchMedia("(max-width: 768px)").matches) return;
    const destination = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: cards.length - 1 }[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    goTo(Math.max(0, Math.min(cards.length - 1, destination)));
  };

  return (
    <div className="careers-slider" role="region" aria-label={label}>
      <div
        id={trackId}
        className={`careers-slider-track careers-slider-${variant}`}
        ref={track}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        tabIndex={0}
        role="group"
        aria-label={`${label} cards`}
      >
        {cards.map((card, index) => (
          <div className="careers-slider-slide" key={card.key || index} role="group" aria-label={`${index + 1} of ${cards.length}`}>
            {card}
          </div>
        ))}
      </div>
      <div className="careers-slider-controls" aria-label={`${label} navigation`}>
        <button className="careers-slider-arrow" type="button" aria-label={`Previous ${label} card`} aria-controls={trackId} disabled={active === 0} onClick={() => goTo(active - 1)}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="careers-slider-dots">
          {cards.map((card, index) => <button key={card.key || index} className="careers-slider-dot" type="button" aria-label={`Show ${label} card ${index + 1}`} aria-pressed={active === index} aria-controls={trackId} onClick={() => goTo(index)} />)}
        </div>
        <button className="careers-slider-arrow" type="button" aria-label={`Next ${label} card`} aria-controls={trackId} disabled={active === cards.length - 1} onClick={() => goTo(active + 1)}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  );
}
