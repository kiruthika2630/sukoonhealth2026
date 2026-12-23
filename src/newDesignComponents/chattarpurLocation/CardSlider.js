import React, {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export default function CardSlider({
  id,
  label,
  desktopCount = 3,
  mobileOnly = false,
  children,
}) {
  const slides = Children.toArray(children);
  const slideCount = slides.length;
  const trackRef = useRef(null);
  const [position, setPosition] = useState({ index: 0, visible: desktopCount });
  const maxIndex = Math.max(0, slides.length - position.visible);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.firstElementChild) return;
    const visible =
      Number.parseInt(
        getComputedStyle(track.parentElement).getPropertyValue(
          "--chattarpur-cards-visible",
        ),
        10,
      ) || desktopCount;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = track.firstElementChild.getBoundingClientRect().width + gap;
    const index = Math.max(
      0,
      Math.min(slideCount - visible, Math.round(track.scrollLeft / step)),
    );
    setPosition((previous) =>
      previous.index === index && previous.visible === visible
        ? previous
        : { index, visible },
    );
  }, [desktopCount, slideCount]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    measure();
    return () => observer.disconnect();
  }, [measure]);

  function goTo(index) {
    const track = trackRef.current;
    if (!track?.firstElementChild) return;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = track.firstElementChild.getBoundingClientRect().width + gap;
    track.scrollTo({
      left: Math.max(0, Math.min(maxIndex, index)) * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  function onKeyDown(event) {
    const destinations = {
      ArrowLeft: position.index - 1,
      ArrowRight: position.index + 1,
      Home: 0,
      End: maxIndex,
    };
    if (Object.prototype.hasOwnProperty.call(destinations, event.key)) {
      event.preventDefault();
      goTo(destinations[event.key]);
    }
  }

  return (
    <div
      className="delhi-slider"
      data-mobile-only={mobileOnly}
      style={{ "--chattarpur-desktop-cards": desktopCount }}
    >
      <div
        className="delhi-slider-track"
        id={id}
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onScroll={measure}
        onKeyDown={onKeyDown}
      >
        {slides.map((slide, index) => (
          <div
            className="delhi-slider-slide"
            key={slide.key}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="delhi-slider-controls">
        <button
          className="delhi-slider-previous"
          type="button"
          onClick={() => goTo(position.index - 1)}
          disabled={position.index === 0}
          aria-label={`Previous ${label}`}
          aria-controls={id}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="m14 6-6 6 6 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          className="delhi-slider-next"
          type="button"
          onClick={() => goTo(position.index + 1)}
          disabled={position.index >= maxIndex}
          aria-label={`Next ${label}`}
          aria-controls={id}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="m10 6 6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <span className="delhi-slider-status" aria-live="polite">
          {position.index + 1}–
          {Math.min(slides.length, position.index + position.visible)} of{" "}
          {slides.length}
        </span>
      </div>
    </div>
  );
}
