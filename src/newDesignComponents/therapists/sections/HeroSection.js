import React from "react";
import { Button } from "../../../components/homeV22/ui";
import Pin from "../Pin";
import ClinicalReview from "./ClinicalReview";
import heroImage from "../../../images/therapists/hero-hands.jpg";

export default function HeroSection({
  titleId = "therapist-title",
  location = "In person mental health support in Delhi, Gurgaon, Bangalore and Hyderabad",
  title = "Experienced Therapists in India for Personalised Mental Health Support",
  intro = "Whether you’re struggling with anxiety, depression, or simply finding things difficult, our therapists are here to listen and support you with care that’s tailored to you",
}) {
  return (
    <section className="therapists-hero dark" aria-labelledby={titleId}>
      <img
        className="therapists-hero-image"
        src={heroImage}
        alt="Hands offering support and comfort"
        width="1600"
        height="1000"
        fetchPriority="high"
       />
      <div className="wrap therapists-hero-content">
        <p className="therapists-badge therapists-small">
          <Pin />
          {location}
        </p>
        <h1 id={titleId}>{title}</h1>
        <p className="subtitle">{intro}</p>
        <div className="actions">
          <Button href="tel:+918448156500" variant="light" arrow>Call Us</Button>
        </div>
        <ClinicalReview />
      </div>
    </section>
  );
}
