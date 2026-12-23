import React from "react";

import CareersHeroCollage from "../../images/career/careers-hero.jpg";

import {
  CareersCopy,
  CareersCtas,
  CareersBadge,
  CareersHeroInner,
  CareersHeroSection,
  CareersLead,
  CareersTitle,
  OutlineBtn,
  PrimaryBtn,
  HeroArtwork,
  HeroStat,
} from "./styles";

export default function CareersHero() {
  return (
    <CareersHeroSection>
      <CareersHeroInner>
        <CareersCopy>
          <CareersBadge>Careers</CareersBadge>
          <CareersTitle>
            <span>Build</span>{" "}
            <span>The Infrastructure</span>{" "}
            <span>For Mental Health Care</span>{" "}
            <span>In India</span>
          </CareersTitle>
          <CareersLead>
            We&apos;re building India&apos;s most rigorous behavioural health platform across
            inpatient care, campuses, and beyond. If you hold yourself to a high
            standard, you&apos;ll fit right in.
          </CareersLead>
          <CareersCtas>
            <PrimaryBtn className="careers-button" href="#open-roles">
              See Open Roles <span aria-hidden="true">→</span>
            </PrimaryBtn>
            <OutlineBtn className="careers-button" href="#why-sukoon">
              Learn About Life at Sukoon
            </OutlineBtn>
          </CareersCtas>
        </CareersCopy>
        <HeroArtwork>
          <img src={CareersHeroCollage} alt="Clinicians, therapists and campus students at Sukoon Health" width="1280" height="1280" />
          <HeroStat>
            <span className="hero-stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v2M12 3v2M6 4H5a2 2 0 0 0-2 2v3a6 6 0 0 0 12 0V6a2 2 0 0 0-2-2h-1M9 15v2a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="11" r="3"/></svg></span>
            <div><span className="careers-label">Clinical team</span><strong className="careers-small">220+ clinicians</strong></div>
          </HeroStat>
          <HeroStat $campus>
            <span className="hero-stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m2 9 10-5 10 5-10 5L2 9ZM6 11v6c3 3 9 3 12 0v-6M22 9v7"/></svg></span>
            <div><span className="careers-label">On Campus</span><strong className="careers-small">12 universities</strong></div>
          </HeroStat>
        </HeroArtwork>
      </CareersHeroInner>
    </CareersHeroSection>
  );
}
