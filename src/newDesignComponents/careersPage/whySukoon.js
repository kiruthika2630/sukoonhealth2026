import React from "react";
import MobileCardSlider from "./MobileCardSlider";

import {
  WhyCard,
  WhyCardBody,
  WhyCardIcon,
  WhyCardTitle,
  WhySukoonHeader,
  WhySukoonEyebrow,
  WhySukoonInner,
  WhySukoonLead,
  WhySukoonSection,
  WhySukoonTitle,
} from "./styles";

const WHY_CARDS = [
  {
    title: "Mission That Means Something",
    body: "You'll see the patient outcomes your work helps create—not through distant dashboards, but through real lives.",
    icon: "target",
  },
  {
    title: "Multi-city, Multi-vertical Scope",
    body: "Work across inpatient care, campuses, and workplace mental health while growing with an expanding organisation.",
    icon: "growth",
  },
  {
    title: "Clinical Rigour",
    body: "We build care that meets global standards. Quality is never compromised.",
    icon: "stethoscope",
  },
  {
    title: "Access to Founders",
    body: "Ideas move quickly. Collaborate directly with leadership while benefiting from strong institutional support.",
    icon: "people",
  },
  {
    title: "Room to Grow",
    body: "As Sukoon expands, new opportunities and leadership paths continue to open.",
    icon: "eye",
  },
  {
    title: "Wellbeing Matters",
    body: "Supervision, peer support, and structured wellbeing initiatives ensure our people are cared for too.",
    icon: "heart",
  },
];

function TargetIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function GrowthIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m3 17 6-6 4 4 8-10M15 5h6v6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StethoscopeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 15a6 6 0 0 0 12 0v-3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="10" r="2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M3.5 19c0-2.8 2.5-5 5.5-5s5.5 2.2 5.5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M14 14.2c1.7-.7 3.8-.4 5.2 1.1.7.7 1.1 1.6 1.3 2.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EducationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m2 9 10-5 10 5-10 5L2 9ZM6 11v6c3 3 9 3 12 0v-6M22 9v7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ICONS = {
  target: <TargetIcon />,
  growth: <GrowthIcon />,
  stethoscope: <StethoscopeIcon />,
  people: <PeopleIcon />,
  eye: <EducationIcon />,
  heart: <HeartIcon />,
};

export default function CareersWhySukoon() {
  return (
    <WhySukoonSection id="why-sukoon" aria-label="Why Sukoon">
      <WhySukoonInner>
        <WhySukoonHeader>
          <WhySukoonEyebrow>Why Sukoon</WhySukoonEyebrow>
          <WhySukoonTitle>A Career With Actual Stakes</WhySukoonTitle>
          <WhySukoonLead>
            Help build India's mental healthcare system. Make a measurable impact with the autonomy to do your best work.
          </WhySukoonLead>
        </WhySukoonHeader>

        <MobileCardSlider label="Why Sukoon" variant="why">
          {WHY_CARDS.map((card) => (
            <WhyCard key={card.title}>
              <WhyCardIcon>{ICONS[card.icon]}</WhyCardIcon>
              <WhyCardTitle>{card.title}</WhyCardTitle>
              <WhyCardBody>{card.body}</WhyCardBody>
            </WhyCard>
          ))}
        </MobileCardSlider>
      </WhySukoonInner>
    </WhySukoonSection>
  );
}
