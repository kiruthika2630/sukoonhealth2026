import { Faq } from "../../components/homeV22/Collections";
import { Button } from "../../components/homeV22/ui";
import React from "react";
import "./typography.css";
import "./pageLayout.css";
import "./spacing.css";

import { careersFaqArray } from "./faqData";
import CareersFounders from "./founders";
import CareersHero from "./hero";
import CareersLearning from "./learning";
import CareersOpenRoles from "./openRoles";
import CareersStats from "./stats";
import CareersWhoThrives from "./whoThrives";
import CareersWhySukoon from "./whySukoon";
import { CareersRoot, CareersPageInner, PrimaryBtn, OutlineBtn } from "./styles";

export default function CareersPageComponent() {
  return (
    <CareersRoot>
      <CareersHero />
      <CareersStats />
      <CareersOpenRoles />
      <CareersWhySukoon />
      <CareersWhoThrives />
      <CareersLearning />
      <div className="sk-home careers-collections">
        <CareersFounders />
        <Faq
          id="faq"
          items={careersFaqArray}
          footer={
            <Button href="mailto:careers@sukoonhealth.in" variant="ghost" arrow>
              Email the Careers Team
            </Button>
          }
        />
      </div>
      <section className="careers-section sukoon-page-section" style={{ background: "var(--color-surface-dark)", color: "var(--color-text-inverse)", textAlign: "center" }}>
        <CareersPageInner>
          <h2 className="careers-heading careers-heading-light" style={{ margin: "0 0 24px" }}>Ready to join Sukoon?</h2>
          <p className="careers-body careers-body-light" style={{ maxWidth: 660, margin: "0 auto 32px" }}>Browse our current opportunities or submit your profile. We&apos;d love to hear from people who care deeply about building the future of mental healthcare.</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
            <PrimaryBtn className="careers-button" href="#open-roles">See open roles <span aria-hidden="true">→</span></PrimaryBtn>
            <OutlineBtn className="careers-button" href="mailto:careers@sukoonhealth.in?subject=Career%20profile">Submit your profile</OutlineBtn>
          </div>
        </CareersPageInner>
      </section>
    </CareersRoot>
  );
}


