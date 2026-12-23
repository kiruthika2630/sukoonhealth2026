import React from "react";
import YouTubeVideo from "../YouTubeVideo";
import reviewerImage from "../../../images/disorders/Dr_Satish_Ramaiah.webp";

export default function ForewordVideoSection() {
  return (
    <section className="therapists-section" id="lead-therapist" aria-labelledby="lead-therapist-heading">
      <div className="therapists-container">
        <h2 id="lead-therapist-heading">Hear From Our Experts</h2>
        <p className="subtitle therapists-intro">
          Deep Impact of Complex PTSD — from Sukoon Health’s mental health experts.
        </p>
        <div className="therapists-foreword-grid">
          <div className="therapists-foreword-video">
            <YouTubeVideo videoId="sC-1C4tH3Vw" title="Deep Impact of Complex PTSD" />
            <a
              className="therapists-video-watch-link therapists-small"
              href="https://www.youtube.com/watch?v=sC-1C4tH3Vw"
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on YouTube ↗
            </a>
          </div>
          <figure className="therapists-foreword-quote">
            <svg className="therapists-foreword-quote-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 4H4v7h4c0 4-1 6-4 7v2c5-1 7-5 7-10V6a2 2 0 0 0-2-2Zm11 0h-5v7h4c0 4-1 6-4 7v2c5-1 7-5 7-10V6a2 2 0 0 0-2-2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <blockquote>
              With the kind of expertise you have, the kind of well-trained professionals you have,
              this is going to be a real boon to patients and families who come to you for care.
            </blockquote>
            <figcaption>
              <img src={reviewerImage} alt="Dr. Satish Ramaiah" width="56" height="56" />
              <div>
                <p className="therapists-small"><strong>Dr. Satish Ramaiah</strong></p>
                <p className="therapists-small">
                  Executive Director, Psychiatry Services<br />Sukoon Health
                </p>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
