import React from "react";
import ContentSlider from "../ContentSlider";

export default function ConsultationStepsSection() {
  return (
    <section className="therapists-section warm" aria-labelledby="consult-therapist-heading">
      <div className="therapists-container">
        <h2 id="consult-therapist-heading">
          How To Consult A Sukoon Therapist
        </h2>
        <p className="subtitle therapists-intro">
          Starting therapy can feel like a vulnerable step. We’re here to make it feel a little easier with a gentle, supportive process shaped around you and your pace.
        </p>
        <ContentSlider id="therapist-consultation-cards" label="consultation step" desktopCount={4} mobileOnly>
          <article className="therapists-card therapists-step">
            <span className="therapists-step-number therapists-action">
              1
            </span>
            <h3>
              Reach Out
            </h3>
            <p>
              Call MERA Sukoon (Mental Health Emergency Response and Admission) on +91 84481 56500 or request a call back through our website.
            </p>
          </article>
          <article className="therapists-card therapists-step">
            <span className="therapists-step-number therapists-action">
              2
            </span>
            <h3>
              Initial Screening
            </h3>
            <p>
              A clinician takes your call, understands the current situation, and confirms whether outpatient, inpatient, or emergency care is the right fit.
            </p>
          </article>
          <article className="therapists-card therapists-step">
            <span className="therapists-step-number therapists-action">
              3
            </span>
            <h3>
              Consult a Psychiatrist
            </h3>
            <p>
              You speak with a consultant psychiatrist, online or in person, who takes the time to understand your concerns and connect you with the right clinician for your needs.
            </p>
          </article>
          <article className="therapists-card therapists-step">
            <span className="therapists-step-number therapists-action">
              4
            </span>
            <h3>
              A Plan Built Around You
            </h3>
            <p>
              Your psychiatrist listens to what you’re going through and creates a care plan around you, with A2R+ guiding the next steps when needed.
            </p>
          </article>
        </ContentSlider>
      </div>
    </section>
  );
}
