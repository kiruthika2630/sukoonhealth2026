import { Button as SiteButton } from "../../components/homeV22/ui";
import React, { useState } from "react";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  id,
  centered = true,
}) {
  return (
    <div
      className={`delhi-section-heading ${centered ? "delhi-heading-centered" : "delhi-heading-left"}`}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="delhi-section-title">
        {title}
      </h2>
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </div>
  );
}

export function Button({ href = "#contact", ...props }) {
  return <SiteButton href={href} {...props} />;
}

export function Icon({ name = "check", ...props }) {
  const paths = {
    check: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    shield: (
      <>
        <path d="m12 3 8 4v5c0 5-8 9-8 9s-8-4-8-9V7l8-4Z" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    ),
    leaf: (
      <>
        <path d="M20 3C6 2 2 9 7 15c6 5 13 1 13-12Z" />
        <path d="M4 21 15 9" />
      </>
    ),
    bed: (
      <>
        <path d="M3 18V7m18 11V9H3m0 5h18M7 9V5h6v4" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="7" r="3" />
        <path d="M3 21v-3a6 6 0 0 1 12 0v3m2-17a3 3 0 0 1 0 6m2 4a6 6 0 0 1 2 4v3" />
      </>
    ),
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V6a4 4 0 0 1 8 0v4" />
      </>
    ),
    play: <path d="m9 5 11 7-11 7V5Z" />,
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    star: (
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-3-5.5 3 1-6.2L3 9.6l6.2-.9L12 3Z" />
    ),
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    chat: (
      <path d="M21 11a9 9 0 0 1-9 9 10 10 0 0 1-4-.9L3 21l1.8-5A9 9 0 1 1 21 11Z" />
    ),
  };
  return (
    <svg
      className="delhi-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name] || paths.check}
    </svg>
  );
}

export function VideoEmbed({ videoId, title, image }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="delhi-video">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="delhi-video-preview"
          aria-label={`Play ${title}`}
          onClick={() => setPlaying(true)}
        >
          <img src={image} alt="" loading="lazy" />
          <span className="delhi-play">
            <Icon name="play" />
          </span>
          <span className="delhi-video-caption">{title}</span>
        </button>
      )}
    </div>
  );
}
