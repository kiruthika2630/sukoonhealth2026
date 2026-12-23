import React from "react";
import MobileCardSlider from "./MobileCardSlider";

import {
  LearningCard,
  LearningCardBody,
  LearningCardTitle,
  LearningHeader,
  LearningEyebrow,
  LearningIconWrap,
  LearningInner,
  LearningSection,
  LearningTitle,
} from "./styles";

const CARDS = [
  {
    title: "Mentorship Programme",
    body: "Structured mentorship with senior clinicians and leaders across functions.",
    icon: "mentorship",
  },
  {
    title: "Clinical Supervision",
    body: "Dedicated supervision sessions that strengthen clinical practice.",
    icon: "stethoscope",
  },
  {
    title: "Continuing Education",
    body: "Support for certifications, conferences, and advanced learning opportunities.",
    icon: "graduation",
  },
  {
    title: "Knowledge Sharing",
    body: "Cross-functional learning sessions where clinical and business teams learn from each other.",
    icon: "spark",
  },
];

function MentorshipIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M3.5 19c0-2.8 2.5-5 5.5-5s5.5 2.2 5.5 5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="17" cy="8.5" r="2.4" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M14.2 14.5c1.5-.7 3.4-.5 4.7.9.7.7 1.1 1.6 1.3 2.6"
        stroke="currentColor"
        strokeWidth="1.7"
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
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 15a6 6 0 0 0 12 0v-3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="10" r="2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function GraduationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 10 12 5 2 10l10 5 10-5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M6 12v5c0 .7 2.7 2 6 2s6-1.3 6-2v-5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 10v6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M10.5 4.5 11.7 8.8 16 10l-4.3 1.2-1.2 4.3-1.2-4.3L5 10l4.3-1.2L10.5 4.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 14v5M15 16.5h5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ICONS = {
  mentorship: <MentorshipIcon />,
  stethoscope: <StethoscopeIcon />,
  graduation: <GraduationIcon />,
  spark: <SparkIcon />,
};

export default function CareersLearning() {
  return (
    <LearningSection id="learning" aria-label="Learning and growth">
      <LearningInner>
        <LearningHeader>
          <LearningEyebrow>Learning &amp; Growth</LearningEyebrow>
          <LearningTitle>
            We Invest In People Who Invest In Their Craft
          </LearningTitle>
        </LearningHeader>

        <MobileCardSlider label="Learning and development" variant="learning">
          {CARDS.map((card) => (
            <LearningCard key={card.title}>
              <LearningIconWrap>{ICONS[card.icon]}</LearningIconWrap>
              <LearningCardTitle>{card.title}</LearningCardTitle>
              <LearningCardBody>{card.body}</LearningCardBody>
            </LearningCard>
          ))}
        </MobileCardSlider>
      </LearningInner>
    </LearningSection>
  );
}
