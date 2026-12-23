import React from "react";
import "./chattarpurLocation.css";
import HeroSection from "./sections/HeroSection";
import IntroductionSection from "./sections/IntroductionSection";
import FacilitySection from "./sections/FacilitySection";
import DailyRoutineSection from "./sections/DailyRoutineSection";
import RecoveryModelSection from "./sections/RecoveryModelSection";
import OutcomesSection from "./sections/OutcomesSection";
import TeamSection from "./sections/TeamSection";
import PsychiatristSection from "./sections/PsychiatristSection";
import RecoveryStatementSection from "./sections/RecoveryStatementSection";
import ActivitiesSection from "./sections/ActivitiesSection";
import VirtualTourSection from "./sections/VirtualTourSection";
import AwardsSection from "./sections/AwardsSection";
import HealthcarePartnerSection from "./sections/HealthcarePartnerSection";
import LocationSection from "./sections/LocationSection";
import { Faq, Perspectives } from "../../components/homeV22/Collections";
import { Contact } from "../../components/homeV22/Contact";
import { testmonialsArrChhatarpur } from "../arrayNewData/arrayNewData";
import { Button } from "../../components/homeV22/ui";
import { faqs } from "./content";

const stories = testmonialsArrChhatarpur
  .slice(0, 4)
  .map(({ content, title }) => [content, title]);
const questions = faqs.map(({ question, answer }, index) => ({
  id: "delhi-" + index,
  attributes: { title: question, answer },
}));

export default function ChattarpurLocationPage({ members, groups }) {
  return (
    <main id="content" className="sk-home delhi-page" tabIndex={-1}>
      <HeroSection />
      <IntroductionSection />
      <FacilitySection />
      <DailyRoutineSection />
      <RecoveryModelSection />
      <OutcomesSection />
      <TeamSection members={members} groups={groups} />
      <PsychiatristSection />
      <RecoveryStatementSection />
      <ActivitiesSection />
      <VirtualTourSection />
      <HealthcarePartnerSection />
      <AwardsSection />
      <Perspectives
        id="stories"
        items={stories}
        title="Sukoon Recovery Stories"
        eyebrow="A testament to our holistic mental health treatments."
      />
      <Faq
        id="faq"
        items={questions}
        footer={
          <div>
            <p>
              Our care team is here to help you take the first step towards
              recovery.
            </p>
            <Button href="#contact" arrow>
              Speak With Us
            </Button>
          </div>
        }
      />
      <LocationSection />
      <Contact />
    </main>
  );
}
