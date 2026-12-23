// eslint-disable-next-line no-unused-vars
import React from "react";
import Faq from "../faq";
import QuoteSection from "./quoteSection";
import BenefitsOfHeath from "./benefitsOfHealth";
import InsuranceHeader from "./insusranceHeader";
import InsuranceContainer from "./insuranceContact";
function InsuranceComponent() {
  return (
    <div>
      <InsuranceHeader />
      <QuoteSection />
      <BenefitsOfHeath />
      <InsuranceContainer />
      <Faq />
    </div>
  );
}
export default InsuranceComponent;
