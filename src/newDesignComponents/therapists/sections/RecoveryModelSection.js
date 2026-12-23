import React from "react";
import RecoveryStages, { D2RBadge } from "../../../components/homeV22/RecoveryStages";
import { Icon } from "../../../components/homeV22/ui";
import recoveryGuide from "../../../newDesignImages/pdf/a2r.pdf";

const stages = [
  {
    name: "Acute",
    short: "Assessment and trust",
    description: "Observe, Assess, Build Trust",
    items: [
      "The therapist joins the MDT within the first 24 hours of admission.",
      "No structured therapy sessions yet as the priority is safety and stabilisation.",
      "Begins a background assessment: history, relationships, coping patterns.",
    ],
  },
  {
    name: "Stabilise",
    short: "Coping strategies",
    description: "Reducing symptoms and developing coping strategies",
    items: [
      "Therapy begins in earnest using CBT, DBT, or the clinically appropriate modality.",
      "Sessions focus on the specific concern: thought patterns, emotional regulation, behaviour.",
      "Family or couples sessions introduced where relevant and consented.",
    ],
  },
  {
    name: "Embed",
    short: "Long-term stability",
    description: "Preparing for long-term stability",
    items: [
      "Sessions shift from symptom management to long-term coping and relapse prevention.",
      "The therapist leads aftercare planning",
      "Outpatient therapy continues as part of the transition plan.",
    ],
  },
];

export default function RecoveryModelSection() {
  return (
    <section className="therapists-section therapists-recovery warm" id="therapy-recovery" aria-labelledby="therapy-recovery-heading">
      <div className="wrap therapy-stages">
        <D2RBadge />
        <h2 id="therapy-recovery-heading">
          How Therapy Fits Into Your Recovery
        </h2>
        <h3>
          Introducing The Therapist's Role in A2R+ (Acute to Recovery Plus) Model Of Recovery
        </h3>
        <p className="subtitle therapists-intro">
          Therapy is an integral part of inpatient care from day one. Your therapist works closely with the multidisciplinary team throughout treatment, helping shape clinical decisions, recovery goals, and discharge planning. This integrated approach is guided by our A2R+ (Acute to Recovery Plus) model.
        </p>
        <RecoveryStages stages={stages} label="A2R+ recovery stages" />
        <div className="stage-foot">
          <a href={recoveryGuide} target="_blank" rel="noopener noreferrer">
            Read More About A2R+ <Icon name="arrow-right" />
          </a>
          <span>Acute to Recovery Plus · Three-stage model</span>
        </div>
      </div>
    </section>
  );
}
