import React from "react";
import { SectionHeading } from "../shared";

export default function OutcomesSection() {
  const outcomes = [
    [
      "10–14",
      "Days for stabilisation",
      "Nearly 2× faster than global averages.",
    ],
    ["84%", "Therapy Adherence", "Strong medication ownership post-treatment."],
    [
      "3.4",
      "WHO Responsiveness Score",
      "Reflecting trust across patients and families.",
    ],
    ["8%", "Fewer readmissions", "In the past 6 months."],
  ];
  return (
    <section
      id="outcomes"
      className="delhi-section"
      aria-labelledby="delhi-outcomes-title"
    >
      <div className="wrap">
        <SectionHeading
          eyebrow="Clinical Outcomes"
          id="delhi-outcomes-title"
          title="More Than a Promise. A Measured Outcome."
          subtitle="Our A2R+ and D2R+ recovery models have delivered measurable, independently validated outcomes across 170+ patients."
        />
        <div className="delhi-outcomes">
          {outcomes.map(([value, label, note]) => (
            <article key={label} className="card stat dark">
              <strong>{value}</strong>
              <h3>{label}</h3>
              <div>{note}</div>
            </article>
          ))}
        </div>
        <figure className="delhi-clinical-quote">
          <blockquote>
            “D2R+ is scientifically valid, reproducible, and globally
            competitive.”
          </blockquote>
          <figcaption>
            Dr Somnath Chatterji <span>Former WHO Director</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
