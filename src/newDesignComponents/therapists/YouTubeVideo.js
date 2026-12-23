import React, { useState } from "react";

// Static video IDs and titles are supplied by each section; no CMS request is made.
export default function YouTubeVideo({ videoId, title }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="therapists-youtube-player">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          className="therapists-youtube-preview"
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
        >
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            width="480"
            height="360"
          />
          <span className="therapists-youtube-play-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m9 5 11 7-11 7Z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
