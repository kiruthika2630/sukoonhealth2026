import React from "react";
import ContentSlider from "../ContentSlider";
import YouTubeVideo from "../YouTubeVideo";

// Source: https://sukoon-homepage.netlify.app/mentalhealthexperts/
export default function ExpertVideosSection() {
  return (
    <section className="therapists-section therapists-expert-videos warm" id="therapist-expert-videos" aria-labelledby="therapist-expert-videos-heading">
      <div className="therapists-container">
        <ContentSlider
          id="therapist-expert-videos-heading"
          title="More From Our Experts"
          intro="Hear Sukoon Health’s experts explain mental health conditions, treatment and recovery."
          label="expert video"
        >
          <article className="therapists-card therapists-expert-video-card">
            <YouTubeVideo videoId="sC-1C4tH3Vw" title="Deep Impact of Complex PTSD" />
            <div className="therapists-card-body">
              <h3>Deep Impact of Complex PTSD</h3>
              <a className="therapists-video-watch-link therapists-action" href="https://www.youtube.com/watch?v=sC-1C4tH3Vw" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
            </div>
          </article>
          <article className="therapists-card therapists-expert-video-card">
            <YouTubeVideo videoId="x_wj32FXBV8" title="Alcohol Abuse" />
            <div className="therapists-card-body">
              <h3>Alcohol Abuse</h3>
              <a className="therapists-video-watch-link therapists-action" href="https://www.youtube.com/watch?v=x_wj32FXBV8" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
            </div>
          </article>
          <article className="therapists-card therapists-expert-video-card">
            <YouTubeVideo videoId="PP9fnNXCsYY" title="Body Dysmorphic Disorder" />
            <div className="therapists-card-body">
              <h3>Body Dysmorphic Disorder</h3>
              <a className="therapists-video-watch-link therapists-action" href="https://www.youtube.com/watch?v=PP9fnNXCsYY" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
            </div>
          </article>
          <article className="therapists-card therapists-expert-video-card">
            <YouTubeVideo videoId="oKCgrDxzm-s" title="Persistent Depressive Disorder" />
            <div className="therapists-card-body">
              <h3>Persistent Depressive Disorder</h3>
              <a className="therapists-video-watch-link therapists-action" href="https://www.youtube.com/watch?v=oKCgrDxzm-s" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
            </div>
          </article>
          <article className="therapists-card therapists-expert-video-card">
            <YouTubeVideo videoId="ZNWNOthphkw" title="Complex PTSD" />
            <div className="therapists-card-body">
              <h3>Complex PTSD</h3>
              <a className="therapists-video-watch-link therapists-action" href="https://www.youtube.com/watch?v=ZNWNOthphkw" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
            </div>
          </article>
          <article className="therapists-card therapists-expert-video-card">
            <YouTubeVideo videoId="VdSijc97674" title="Opioid Use Disorder" />
            <div className="therapists-card-body">
              <h3>Opioid Use Disorder</h3>
              <a className="therapists-video-watch-link therapists-action" href="https://www.youtube.com/watch?v=VdSijc97674" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
            </div>
          </article>
        </ContentSlider>
      </div>
    </section>
  );
}
