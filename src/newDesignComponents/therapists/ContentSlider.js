import React, { Children, useEffect, useRef, useState } from "react";
import "../careersPage/mobileSlider.css";

export default function ContentSlider({
  id,
  title,
  intro,
  introAs: Intro = "p",
  label,
  desktopCount = 3,
  mobileOnly = false,
  children,
}) {
  const slides = Children.toArray(children);
  const [isMobile, setIsMobile] = useState(false);
  const [visibleCount, setVisibleCount] = useState(desktopCount);
  const [index, setIndex] = useState(0);
  const touchStart = useRef(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    const update = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      setVisibleCount(mobile ? 1 : window.innerWidth < 1200 ? Math.min(2, desktopCount) : desktopCount);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [desktopCount]);

  const maxOffset = Math.max(0, slides.length - visibleCount);
  const lastIndex = Math.ceil(maxOffset);
  const current = Math.min(index, lastIndex);
  const offset = Math.min(current, maxOffset);
  useEffect(() => { setIndex(value => Math.min(value, lastIndex)); }, [lastIndex]);

  function move(direction) {
    setIndex(value => Math.max(0, Math.min(lastIndex, value + direction)));
  }

  function onKeyDown(event) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home") setIndex(0);
    if (event.key === "End") setIndex(lastIndex);
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  }

  function onTouchEnd(event) {
    if (!touchStart.current) return;
    const end = event.changedTouches[0];
    const dx = touchStart.current.x - end.clientX;
    const dy = touchStart.current.y - end.clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick.current = true;
      move(dx > 0 ? 1 : -1);
    }
    touchStart.current = null;
  }

  if (mobileOnly && !isMobile) {
    return <div className={`therapists-grid therapists-grid-${desktopCount === 4 ? "four" : "three"}`}>{children}</div>;
  }

  return (
    <div className="therapists-slider" style={{ "--slides-visible": visibleCount }}>
      {title && <h2 id={id}>{title}</h2>}
      {intro && <Intro className="subtitle therapists-intro">{intro}</Intro>}
      <div className="therapists-slider-body">
        <div className={isMobile ? "careers-slider-controls" : "therapists-carousel-buttons"}>
          <button
            className={isMobile ? "careers-slider-arrow" : "therapists-action"}
            type="button"
            onClick={() => move(-1)}
            disabled={current === 0}
            aria-label={`Previous ${label}`}
            aria-controls={`${id}-slides`}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          {isMobile && <div className="careers-slider-dots">
            {slides.map((slide, number) => (
              <button key={slide.key} className="careers-slider-dot" type="button" aria-label={`Show ${label} card ${number + 1}`} aria-pressed={current === number} aria-controls={`${id}-slides`} onClick={() => setIndex(number)} />
            ))}
          </div>}
          <button
            className={isMobile ? "careers-slider-arrow" : "therapists-action"}
            type="button"
            onClick={() => move(1)}
            disabled={current === lastIndex}
            aria-label={`Next ${label}`}
            aria-controls={`${id}-slides`}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <div
          className="therapists-slider-viewport"
          id={`${id}-slides`}
          tabIndex="0"
          role="region"
          aria-roledescription="carousel"
          aria-label={label}
          onKeyDown={onKeyDown}
          onTouchStart={event => {
            suppressClick.current = false;
            touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
          }}
          onTouchEnd={onTouchEnd}
          onTouchCancel={() => { touchStart.current = null; }}
          onClickCapture={event => {
            if (suppressClick.current) {
              event.preventDefault();
              event.stopPropagation();
              suppressClick.current = false;
            }
          }}
        >
          <div
            className="therapists-slider-track"
            style={{ transform: `translateX(calc(-${offset} * ((100% + 24px) / ${visibleCount})))` }}
          >
            {slides.map((slide, number) => {
              const hidden = number + 1 <= offset || number >= offset + visibleCount;
              return (
                <div
                  className="therapists-slider-slide"
                  key={slide.key}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${number + 1} of ${slides.length}`}
                  aria-hidden={hidden}
                  inert={hidden ? "" : undefined}
                >
                  {slide}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
