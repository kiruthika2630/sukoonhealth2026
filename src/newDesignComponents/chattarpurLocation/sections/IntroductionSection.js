import React from "react";
import { images } from "../content";
import { SectionHeading, Button, Icon } from "../shared";

export default function IntroductionSection() {
  return (
    <section className="delhi-section" aria-labelledby="delhi-intro-title">
      <div className="wrap delhi-split delhi-intro">
        <div>
          <SectionHeading
            eyebrow="Experience Sukoon"
            id="delhi-intro-title"
            title="Come, Find Your Way Back To Yourself"
            subtitle="Welcome to our Drug & Alcohol Rehabilitation Centre in Chhatarpur, New Delhi — a state-of-the-art rehab facility scientifically designed to help individuals recover from alcohol and drug addiction with compassion, dignity, and expert care."
          />
          <div className="delhi-intro-actions">
            <Button>
              Book Appointment <Icon name="arrow" />
            </Button>
          </div>
        </div>
        <div className="delhi-intro-image">
          <img
            src={images.lounge}
            alt="Sunlit lounge at Sukoon Chattarpur"
            loading="lazy"
          />
          <div className="delhi-image-badge">
            <Icon name="star" />
            <span>
              ET Best Mental Healthcare
              <br />
              <strong>Hospital 2022 &amp; 2023</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
