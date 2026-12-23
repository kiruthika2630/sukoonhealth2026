// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  QuoteSectionWrapper,
  CarouselWrapper,
} from "../../styles/homePageStyle";
import InsuranceCarouselContent from "../staticComponent/card";
export default function QuoteSection() {
  return (
    <QuoteSectionWrapper>
      <CarouselWrapper responsiveTop="-15rem">
        <InsuranceCarouselContent
          forStyle="insurence"
          title="All major insurances accepted"
          type=""
          subTitle="We accept cashless options through the many healthcare insurance providers"
        />
      </CarouselWrapper>
    </QuoteSectionWrapper>
  );
}
