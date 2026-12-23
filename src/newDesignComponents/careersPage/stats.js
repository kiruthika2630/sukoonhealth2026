import React, { useEffect, useRef, useState } from "react";

import {
  CareersStatItem,
  CareersStatLabel,
  CareersStatMeta,
  CareersStatsGrid,
  CareersStatsInner,
  CareersStatsSection,
  CareersStatValue,
  CareersStatsHeader,
  CareersStatsEyebrow,
  CareersStatsTitle,
} from "./styles";

const CAREERS_STATS = [
  {
    value: "3",
    label: "Cities",
  },
  {
    value: "10+",
    label: "Clinical specialisations",
  },
  {
    value: "12+",
    label: "University campuses",
  },
  {
    value: "180M+",
    label: "Individuals Treated",
  },
];

const parseMetricValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return { number: 0, suffix: "", decimals: 0 };
  }

  const text = String(value).trim();
  const match = text.match(/^([\d,.]+)(.*)$/);
  if (!match) return { number: 0, suffix: text, decimals: 0 };

  const raw = match[1].replace(/,/g, "");
  const number = Number(raw);
  const suffix = match[2] || "";
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;

  return {
    number: Number.isNaN(number) ? 0 : number,
    suffix,
    decimals,
  };
};

const formatCount = (value, decimals, suffix) => {
  const rounded =
    decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
  return `${rounded}${suffix}`;
};

function useSectionInView() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { sectionRef, isVisible };
}

function useCountUp(target, isActive, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setValue(0);
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setValue(target);
      return undefined;
    }

    let start;
    let frameId;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setValue(target * eased);
      if (progress < 1) frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isActive, target, duration]);

  return value;
}

function AnimatedStatValue({ value, isActive, delay = 0 }) {
  const { number, suffix, decimals } = parseMetricValue(value);
  const counted = useCountUp(number, isActive, 1200 + delay);

  return (
    <CareersStatValue>
      {formatCount(counted, decimals, suffix)}
    </CareersStatValue>
  );
}

export default function CareersStats() {
  const { sectionRef, isVisible } = useSectionInView();

  return (
    <CareersStatsSection id="sukoon-at-a-glance" ref={sectionRef} aria-label="Sukoon at a glance">
      <CareersStatsInner>
        <CareersStatsHeader>
          <CareersStatsEyebrow>Sukoon at a Glance</CareersStatsEyebrow>
          <CareersStatsTitle>Building the future of mental healthcare</CareersStatsTitle>
        </CareersStatsHeader>
        <CareersStatsGrid>
          {CAREERS_STATS.map((stat, index) => (
            <CareersStatItem key={stat.label}>
              <AnimatedStatValue
                value={stat.value}
                isActive={isVisible}
                delay={index * 120}
              />
              <CareersStatLabel>{stat.label}</CareersStatLabel>
              {stat.meta ? <CareersStatMeta>{stat.meta}</CareersStatMeta> : null}
            </CareersStatItem>
          ))}
        </CareersStatsGrid>
      </CareersStatsInner>
    </CareersStatsSection>
  );
}
