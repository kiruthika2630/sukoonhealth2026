import React from "react";
import ContentSlider from "../ContentSlider";
import why1 from "../../../images/therapists/why-1.jpg";
import why2 from "../../../images/therapists/why-2.jpg";
import why3 from "../../../images/therapists/why-3.jpg";
import why4 from "../../../images/therapists/why-4.jpg";

export default function WhySukoonSection() {
  return (
    <section className="therapists-section" aria-labelledby="why-therapist-heading">
      <div className="therapists-container">
        <ContentSlider
          id="why-therapist-heading"
          title="Why A Sukoon Therapist"
          intro="The right therapist can shape your recovery experience. At Sukoon, therapy combines compassion with clinical expertise. Here's what makes our therapists different."
          label="therapist benefit"
        >
          <article className="therapists-card therapists-why-card">
            <img src={why1} alt="A clinician in a consultation room" loading="lazy" width="800" height="600" />
            <div className="therapists-card-body">
              <p className="therapists-eyebrow therapists-label">
                01
              </p>
              <h3>
                Psychiatrist-Supervised Therapy
              </h3>
              <p>
                Every therapist works under the clinical oversight of consultant psychiatrists trained in the UK's NHS system, ensuring every therapy plan is personalised.
              </p>
            </div>
          </article>
          <article className="therapists-card therapists-why-card">
            <img
              src={why2}
              alt="Mental health professionals working together"
              loading="lazy"
              width="800"
              height="600"
             />
            <div className="therapists-card-body">
              <p className="therapists-eyebrow therapists-label">
                02
              </p>
              <h3>
                Specialist Collaboration Approach
              </h3>
              <p>
                Your therapist works closely with psychiatrists, psychologists, nurses, and other specialists to understand what you’re going through and ensure your care is tailored to your needs.
              </p>
            </div>
          </article>
          <article className="therapists-card therapists-why-card">
            <img src={why3} alt="A welcoming care environment" loading="lazy" width="800" height="600" />
            <div className="therapists-card-body">
              <p className="therapists-eyebrow therapists-label">
                03
              </p>
              <h3>
                Excellence At Every Step
              </h3>
              <p>
                Sukoon delivers every therapy plan at NABH-accredited hospitals, in line with evidence-based clinical protocols and the Mental Healthcare Act, 2017.
              </p>
            </div>
          </article>
          <article className="therapists-card therapists-why-card">
            <img src={why4} alt="Compassionate mental health support" loading="lazy" width="800" height="600" />
            <div className="therapists-card-body">
              <p className="therapists-eyebrow therapists-label">
                04
              </p>
              <h3>
                Touching 85,000 Lives and Counting
              </h3>
              <p>
                Good therapy starts with feeling heard and understood. Having supported over 85,000 people, our therapists meet you where you are and create a safe, personalised space to help you move forward.
              </p>
            </div>
          </article>
        </ContentSlider>
      </div>
    </section>
  );
}
