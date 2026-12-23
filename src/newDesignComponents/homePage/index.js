// eslint-disable-next-line no-unused-vars
import React from "react";
import { SingleSectionWrapper, InfraSectionWrapper } from "../../styles/homePageStyle";
import Faq from "../faq";
import BookAppoinment from "../bookAppoinment";
import OurLocation from "../ourLocation";
import AtSukoon from "../atSukoon";
import WhatWeTreat from "../whatwetreat";
import InsuranceSection from "../insurance";
import OurInfraStructure from "../ourInfraStructure";
import BannerSection from "../../components/banner/bannerSection";
import Experts from "../experts";
import OurTestiMonial from "../ourTestimonials";
import DoctorsTestimonials from "../doctorsTestimonials";
import { homeFaqArray } from "../arrayNewData/faqArrayData";
import MeraSukoon from "../meraSukoon";
import { testmonialsArray } from "../arrayNewData/arrayNewData";
import OurMissionComp from "../ourMission";
import CashlessInsuranceComp from "../cashLessInsurance";
import RevolutionaryComp from "../revolutionary";
import A2Rpdf from "../../newDesignImages/pdf/a2r.pdf";

function HomeNewPage() {
  return (
    <section>
      <SingleSectionWrapper margin="0" responsiveMargin="0" entireSection>
        <BannerSection />
      </SingleSectionWrapper>
      <AtSukoon homepageContent />
      <SingleSectionWrapper responsiveMargin="0" margin="0">
        <InsuranceSection />
      </SingleSectionWrapper>
      <OurMissionComp />
      <RevolutionaryComp
        title="Our Treatment Model: A2R+ (Acute to Recovery Plus)"
        subtitle="A unique 3 phase model for inpatient psychiatric care:<b> Acute, Stabilise, and Embed.</b>"
        pdfUrl={A2Rpdf}
      />
      <SingleSectionWrapper responsiveMargin="0" margin="0">
        <WhatWeTreat />
      </SingleSectionWrapper>
      <SingleSectionWrapper responsiveMargin="0" margin="0">
        <Experts
          subTitle="Led by India’s brightest minds, our teams work together within a shared framework, ensuring every aspect of your treatment is aligned towards holistic recovery."
          newHomePage
        />
      </SingleSectionWrapper>
      <CashlessInsuranceComp />
      <SingleSectionWrapper margin="0" responsiveMargin="0">
        <MeraSukoon homepageContent />
      </SingleSectionWrapper>
      <SingleSectionWrapper responsiveMargin="0rem 0 0rem 0">
        <OurLocation customTitle="Find Your Nearest Sukoon Centre" />
      </SingleSectionWrapper>
      <InfraSectionWrapper
        responsiveMargin="1.5rem 0 0rem 0"
        midResponsive="0"
      >
        <OurInfraStructure />
      </InfraSectionWrapper>
      <SingleSectionWrapper midResponsive="0">
        <OurTestiMonial testmonialsArr={testmonialsArray} />
      </SingleSectionWrapper>
      <SingleSectionWrapper
        responsiveMargin="1rem 0 0rem 0"
        midResponsive="0"
        margin="2rem 0 0 0"
      >
        <Faq faqArrayProp={homeFaqArray} />
      </SingleSectionWrapper>
      <SingleSectionWrapper midResponsive="0" margin="2.5rem 0">
        <DoctorsTestimonials />
      </SingleSectionWrapper>
      <SingleSectionWrapper responsiveMargin="0" margin="0">
        <BookAppoinment />
      </SingleSectionWrapper>
    </section>
  );
}

export default HomeNewPage;
