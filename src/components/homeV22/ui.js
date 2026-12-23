import React, { useEffect, useState, useRef } from "react";
import { icons } from "./icons";

export const phone = "tel:+918448156500";
export const booking = "https://patient.sukoonhealth.com/";
export function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={"icon " + (name === "arrow-right" ? "icon-arrow" : "")}
    >
      {icons[name]}
    </svg>
  );
}
export function Button({
  variant = "primary",
  size = "",
  arrow = false,
  children,
  ...props
}) {
  const Tag = props.href ? "a" : "button";
  return (
    <Tag
      {...(!props.href ? { type: "button" } : {})}
      className={"sk-btn sk-btn--" + variant + (size ? " sk-btn--" + size : "")}
      {...props}
    >
      {children}
      {arrow && <Icon name="arrow-right" />}
    </Tag>
  );
}

export function useReveals(root) {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (!window.IntersectionObserver || media.matches) return;
    const nodes = root.current.querySelectorAll(
      "main section:not(.hero),.stagger > *",
    );
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("waiting");
            observer.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px 40px 0px" },
    );
    nodes.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("waiting");
        observer.observe(el);
      }
    });
    const reveal = () => nodes.forEach((el) => el.classList.remove("waiting"));
    media.addEventListener("change", reveal);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", reveal);
      reveal();
    };
  }, [root]);
}

export function Counter({ value }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (!window.IntersectionObserver || media.matches) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(time) {
        const t = media.matches
          ? 1
          : Math.min(1, Math.max(0, (time - start) / 1600));
        el.textContent = Math.round(value * (1 - (1 - t) ** 3));
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <span ref={ref}>{value}</span>;
}

// Native scrolling supports trackpads and touch, including fractional cards.
export function Rail({ label, children, kind }) {
  const rail = useRef(null);
  const [pos, setPos] = useState({ at: 0, end: 0 });
  useEffect(() => {
    const node = rail.current;
    function measure() {
      const step =
        node.children[1]?.offsetLeft - node.children[0]?.offsetLeft || 1;
      const end = Math.max(
        0,
        Math.min(
          node.children.length - 1,
          Math.round((node.scrollWidth - node.clientWidth) / step),
        ),
      );
      const at =
        node.scrollLeft + node.clientWidth >= node.scrollWidth - 1
          ? end
          : Math.round(node.scrollLeft / step);
      setPos((prev) =>
        prev.at === at && prev.end === end ? prev : { at, end },
      );
    }
    const ro = new ResizeObserver(measure);
    ro.observe(node);
    measure();
    node.addEventListener("scroll", measure);
    return () => {
      ro.disconnect();
      node.removeEventListener("scroll", measure);
    };
  }, []);
  function jump(i) {
    const node = rail.current;
    if (!node.children[i]) return;
    node.scrollTo({
      left: node.children[i].offsetLeft - node.children[0].offsetLeft,
    });
  }
  return (
    <div
      className={"rail " + kind}
      role="group"
      aria-label={label}
      aria-roledescription="carousel"
    >
      <div className="track" ref={rail}>
        {children}
      </div>
      {pos.end > 0 && (
        <div className="controls">
          <Button
            variant="secondary"
            aria-label={"Previous " + label}
            disabled={!pos.at}
            onClick={() => jump(pos.at - 1)}
          >
            <Icon name="arrow-left" />
          </Button>
          <span className="sr" aria-live="polite">
            {pos.at + 1} of {pos.end + 1}
          </span>
          <Button
            variant="secondary"
            aria-label={"Next " + label}
            disabled={pos.at === pos.end}
            onClick={() => jump(pos.at + 1)}
          >
            <Icon name="arrow-right" />
          </Button>
        </div>
      )}
    </div>
  );
}

export function Slider({ label, items, render, dots = false }) {
  const [index, select] = useState(0);
  const start = useRef(null);
  const move = (n) => select((i) => (i + n + items.length) % items.length);
  if (!items.length) return null;
  return (
    <div
      role="group"
      aria-label={label}
      aria-roledescription="carousel"
      onTouchStart={(e) => (start.current = e.touches[0])}
      onTouchEnd={(e) => {
        if (!start.current) return;
        const dx = e.changedTouches[0].clientX - start.current.clientX,
          dy = e.changedTouches[0].clientY - start.current.clientY;
        if (Math.abs(dx) > Math.max(50, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        start.current = null;
      }}
    >
      {render(index)}
      <div className="controls center">
        <Button
          variant="secondary"
          aria-label={"Previous " + label}
          onClick={() => move(-1)}
        >
          <Icon name={dots ? "chevron-right" : "arrow-left"} />
        </Button>
        {dots && (
          <div className="dots">
            {items.map((_, i) => (
              <button
                key={i}
                aria-label={"Show " + label + " " + (i + 1)}
                aria-pressed={index === i}
                onClick={() => select(i)}
              />
            ))}
          </div>
        )}
        <span aria-live="polite" className={dots ? "sr" : ""}>
          {index + 1} / {items.length}
        </span>
        <Button
          variant="secondary"
          aria-label={"Next " + label}
          onClick={() => move(1)}
        >
          <Icon name={dots ? "chevron-right" : "arrow-right"} />
        </Button>
      </div>
    </div>
  );
}
