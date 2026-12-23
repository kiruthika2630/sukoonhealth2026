import React from "react";
import { Header, Footer } from "../../components/homeV22/Navigation";
import "../../components/homeV22/grid.css";
import "../../components/homeV22/system.css";
import "../../components/homeV22/home.scss";
import { Seo } from "../../components/SEO";

import heroImage from "../../images/therapists/hero-hands.jpg";
import "../../styles/therapistsPage.css";
import HeroSection from "../../newDesignComponents/therapists/sections/HeroSection";
import WhySukoonSection from "../../newDesignComponents/therapists/sections/WhySukoonSection";
import TeamLocationsSection from "../../newDesignComponents/therapists/sections/TeamLocationsSection";
import TreatmentOptionsSection from "../../newDesignComponents/therapists/sections/TreatmentOptionsSection";
import ConsultationStepsSection from "../../newDesignComponents/therapists/sections/ConsultationStepsSection";
import ForewordVideoSection from "../../newDesignComponents/therapists/sections/ForewordVideoSection";
import CareStatementSection from "../../newDesignComponents/therapists/sections/CareStatementSection";
import CareGallerySection from "../../newDesignComponents/therapists/sections/CareGallerySection";
import RecoveryModelSection from "../../newDesignComponents/therapists/sections/RecoveryModelSection";
import FacilityWalkthroughSection from "../../newDesignComponents/therapists/sections/FacilityWalkthroughSection";
import ExpertVideosSection from "../../newDesignComponents/therapists/sections/ExpertVideosSection";
import TestimonialsSection from "../../newDesignComponents/therapists/sections/TestimonialsSection";
import FaqSection from "../../newDesignComponents/therapists/sections/FaqSection";
import ContactSection from "../../newDesignComponents/therapists/sections/ContactSection";

export default function TherapistsPage() {
  return (
    <>
      <div className="sk-home site-header">
        <Header />
      </div>
      <main id="content" tabIndex={-1} className="sk-home therapist-page">
        <HeroSection />
        <WhySukoonSection />
        <TeamLocationsSection />
        <TreatmentOptionsSection />
        <ConsultationStepsSection />
        <ForewordVideoSection />
        <CareStatementSection />
        <CareGallerySection />
        <RecoveryModelSection />
        <FacilityWalkthroughSection />
        <ExpertVideosSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <div className="sk-home site-end">
        <Footer />
      </div>
    </>
  );
}

export const Head = () => (
  <Seo
    seoTitle="Connect With Experienced Therapists in India | Sukoon Health"
    description="Meet experienced therapists in India at Sukoon Health for personalised support for all your mental health needs. Find the right care for you."
    siteUrl="https://www.sukoonhealth.com/therapists/"
    image={`https://www.sukoonhealth.com${heroImage}`}
  />
);
