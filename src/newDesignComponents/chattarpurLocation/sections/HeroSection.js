import React from "react";
import { images } from "../content";
import { Button, Icon } from "../shared";

export default function HeroSection() {
  return (
    <section className="delhi-hero" aria-labelledby="delhi-hero-title">
      <img
        className="delhi-hero-image"
        src={images.hero}
        alt="Sukoon Recovery Centre facility at dusk"
        fetchpriority="high"
      />
      <div className="wrap delhi-hero-inner">
        <p className="eyebrow">
          Chattarpur, New Delhi · De-addiction & Rehabilitation
        </p>
        <h1 id="delhi-hero-title">
          Sukoon
          <br />
          De-addiction &amp; Rehab Centre
        </h1>
        <div className="delhi-hero-badges">
          {[
            "ET Best Mental Healthcare Hospital 2022 & 2023",
            "170+ people, independently validated outcomes",
            "24/7 medical supervision",
            "Fully confidential",
          ].map((text) => (
            <span key={text}>
              <Icon name="star" />
              {text}
            </span>
          ))}
        </div>
        <div className="delhi-actions">
          <Button variant="light">Book Appointment</Button>
          <Button href="#tour" variant="outline-light">
            <Icon name="play" />
            Take a Virtual Tour
          </Button>
        </div>
        <ul className="delhi-trust-strip">
          {[
            ["shield", "Evidence-Based Treatment"],
            ["bed", "Luxury Private Rooms"],
            ["people", "Multidisciplinary Team"],
            ["lock", "Confidential Care"],
          ].map(([icon, label]) => (
            <li key={label}>
              <Icon name={icon} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
