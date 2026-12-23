import React from "react";
import ContentSlider from "../ContentSlider";
import { Link } from "gatsby";
import Pin from "../Pin";

export default function TeamLocationsSection() {
  return (
    <section className="therapists-section warm" id="meet-therapists" aria-labelledby="meet-therapists-heading">
      <div className="therapists-container">
        <h2 id="meet-therapists-heading">
          Meet Our Therapists
        </h2>
        <p className="subtitle therapists-intro">
          Find the right therapist or counsellor at a Sukoon centre near you. Select your city to begin.
        </p>
        <ContentSlider id="therapist-city-cards" label="therapist city" desktopCount={4} mobileOnly>
          <Link className="therapists-card therapists-city" to="/rehabilitation-centre-in-delhi/">
            <span className="therapists-eyebrow therapists-label">
              <Pin />
              Delhi
            </span>
            <h3>
              Therapists in Delhi
            </h3>
            <p>
              NABH-accredited psychiatric care in the capital, with inpatient, rehabilitation, and outpatient services.
            </p>
            <span className="therapists-card-cta therapists-action">
              View Therapists{" "}
              <span aria-hidden="true">
                →
              </span>
            </span>
          </Link>
          <Link className="therapists-card therapists-city" to="/psychiatric-hospital-in-gurgaon/">
            <span className="therapists-eyebrow therapists-label">
              <Pin />
              Gurgaon
            </span>
            <h3>
              Therapists in Gurgaon
            </h3>
            <p>
              Expert counselling and therapy at our Gurgaon centre, alongside acute inpatient and outpatient care.
            </p>
            <span className="therapists-card-cta therapists-action">
              View Therapists{" "}
              <span aria-hidden="true">
                →
              </span>
            </span>
          </Link>
          <Link className="therapists-card therapists-city" to="/psychiatric-hospital-in-bengaluru/">
            <span className="therapists-eyebrow therapists-label">
              <Pin />
              Bangalore
            </span>
            <h3>
              Therapists in Bangalore
            </h3>
            <p>
              We provide compassionate mental healthcare in the heart of India's southern hub, with counselling, OPD services, acute inpatient psychiatry, and 24/7 support through MERA Sukoon.
            </p>
            <span className="therapists-card-cta therapists-action">
              View Therapists{" "}
              <span aria-hidden="true">
                →
              </span>
            </span>
          </Link>
          <Link className="therapists-card therapists-city" to="/psychiatric-hospital-in-hyderabad/">
            <span className="therapists-eyebrow therapists-label">
              <Pin />
              Hyderabad
            </span>
            <h3>
              Therapists in Hyderabad
            </h3>
            <p>
              Trusted counselling and structured therapy at our Hyderabad facility, with psychiatrist-supervised care and MDT support.
            </p>
            <span className="therapists-card-cta therapists-action">
              View Therapists{" "}
              <span aria-hidden="true">
                →
              </span>
            </span>
          </Link>
        </ContentSlider>
        <div className="therapists-book-banner">
          <h3>
            Get personalised therapy from experts who care
          </h3>
          <a className="therapists-button therapists-action" href="https://patient.sukoonhealth.com/">
            Book An Appointment{" "}
            <span aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
