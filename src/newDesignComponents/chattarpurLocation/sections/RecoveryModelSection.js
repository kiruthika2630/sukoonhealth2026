import React from "react";
import { stages } from "../content";
import { SectionHeading, Button, Icon } from "../shared";
import RecoveryStages, { D2RBadge } from "../../../components/homeV22/RecoveryStages";
import guide from "../../../newDesignImages/pdf/d2r.pdf";

const pathway = stages.map(({ title, phase, description, points }) => ({
  name: title,
  short: phase,
  description,
  items: points,
  headingSuffix: " · " + phase,
}));

export default function RecoveryModelSection() {
  return (
    <section
      id="journey"
      className="delhi-section warm"
      aria-labelledby="delhi-journey-title"
    >
      <div className="wrap therapy-stages">
        <D2RBadge />
        <SectionHeading
          eyebrow="The D2R+ Recovery Model"
          id="delhi-journey-title"
          title="Introducing the Evidence-Based D2R+ Treatment Model"
          subtitle="A Structured Pathway to Relapse-Free Recovery"
        />
        <p className="delhi-section-copy">
          Developed by our multidisciplinary team, the D2R+ Recovery Model
          combines evidence-based treatment to help individuals build the
          foundations for a relapse-free life. The D2R+ model guides every
          individual through recovery, step by step.
        </p>
        <RecoveryStages stages={pathway} label="D2R+ recovery stages" />
        <div className="delhi-journey-bottom">
          <p>
            Recovery does not end at discharge. Over the past six months, our
            centre has reported <strong>8% fewer readmissions</strong> —
            indicating stronger long-term recovery and reduced relapse risk
            after discharge.
          </p>
          <Button href={guide} target="_blank" rel="noreferrer">
            Learn More About Our D2R+ Program <Icon name="arrow" />
          </Button>
        </div>
      </div>
    </section>
  );
}
