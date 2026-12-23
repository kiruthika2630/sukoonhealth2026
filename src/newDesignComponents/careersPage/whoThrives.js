import React from "react";
import MobileCardSlider from "./MobileCardSlider";

import {
  WhoThrivesCard,
  WhoThrivesCardLabel,
  WhoThrivesCardTitle,
  WhoThrivesHeader,
  WhoThrivesEyebrow,
  WhoThrivesInner,
  WhoThrivesItem,
  WhoThrivesList,
  WhoThrivesSection,
  WhoThrivesTitle,
} from "./styles";

const GROUPS = [
  {
    label: "Clinical professionals",
    title: "Rigour, empathy, patience.",
    icon: "clinical",
    points: [
      "You practise evidence-based care with humility",
      "You care about outcomes, not just sessions",
      "You want structured supervision and peer learning",
      "You believe dignity is non-negotiable in psychiatry",
    ],
  },
  {
    label: "Non-clinical professionals",
    title: "Builders who ship.",
    icon: "nonClinical",
    points: [
      "You default to first-principles thinking",
      "You write clearly and disagree honestly",
      "You've built something from zero to one before",
      "You want your work to compound into real impact",
    ],
  },
];

function ClinicalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 3v2M12 3v2M6 4H5a2 2 0 0 0-2 2v3a6 6 0 0 0 12 0V6a2 2 0 0 0-2-2h-1M9 15v2a5 5 0 0 0 10 0v-3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="19" cy="11" r="3" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5 13.4 9.2 19 10.5l-5.6 1.4L12 17.5l-1.4-5.6L5 10.5l5.6-1.3L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 15.5 19 17.2 20.7 17.7 19 18.2 18.5 20 18 18.2 16.3 17.7 18 17.2 18.5 15.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m5.5 12.5 4 4 9-9"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ICONS = {
  clinical: <ClinicalIcon />,
  nonClinical: <SparkIcon />,
};

export default function CareersWhoThrives() {
  return (
    <WhoThrivesSection id="who-thrives" aria-label="Who thrives here">
      <WhoThrivesInner>
        <WhoThrivesHeader>
          <WhoThrivesEyebrow>Who thrives here</WhoThrivesEyebrow>
          <WhoThrivesTitle>
            We Hire for Excellence, Not Just Credentials
          </WhoThrivesTitle>
        </WhoThrivesHeader>

        <MobileCardSlider label="Who thrives here" variant="thrives">
          {GROUPS.map((group) => (
            <WhoThrivesCard key={group.label}>
              <WhoThrivesCardLabel>
                <span className={`icon ${group.icon}`}>{ICONS[group.icon]}</span>
                {group.label}
              </WhoThrivesCardLabel>
              <WhoThrivesCardTitle>{group.title}</WhoThrivesCardTitle>
              <WhoThrivesList>
                {group.points.map((point) => (
                  <WhoThrivesItem key={point}>
                    <span className="check">
                      <CheckIcon />
                    </span>
                    <span>{point}</span>
                  </WhoThrivesItem>
                ))}
              </WhoThrivesList>
            </WhoThrivesCard>
          ))}
        </MobileCardSlider>
      </WhoThrivesInner>
    </WhoThrivesSection>
  );
}
