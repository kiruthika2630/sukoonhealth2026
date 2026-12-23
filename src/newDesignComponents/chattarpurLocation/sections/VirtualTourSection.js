import React from "react";
import { SectionHeading } from "../shared";
export default function VirtualTourSection() {
  return (
    <section
      id="tour"
      className="delhi-section warm"
      aria-labelledby="delhi-tour-title"
    >
      <div className="wrap">
        <SectionHeading
          eyebrow="Virtual Walkthrough"
          id="delhi-tour-title"
          title="Take a Virtual Tour"
          subtitle="Check out our thoughtfully designed rehabilitation centre in Chhatarpur. Watch our facility walkthrough!"
          centered
        />
        <div className="delhi-video">
          <iframe
            src="https://www.youtube.com/embed/zohhS6tYkxU"
            title="Sukoon Recovery Centre | Virtual Tour | Rehabilitation Centre Walkthrough"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
