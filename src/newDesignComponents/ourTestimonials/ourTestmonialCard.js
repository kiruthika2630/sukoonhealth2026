// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  MobileTestQuoteImage,
  OurTestMonialCardWrapper,
  TestCardContent,
  TestCardQuoteimage,
  TestCardSubTitle,
  TestCardTitle,
} from "./ourTestimonialStyle";
import QuotesImage from "../../images/ourTestimonial/quotes.svg";
import MobileQuotesimage from "../../images/ourTestimonial/mobile-quotes.svg";

export default function OurTestmonialCard({ cardData, active }) {
  return (
    <OurTestMonialCardWrapper active={active}>
      <div>
        <TestCardTitle>
          <h2>{cardData.headLetter}</h2>
          <TestCardSubTitle>
            {cardData.communityName && <h4>{cardData.communityName}</h4>}
            <h5>{cardData.title}</h5>
            <p>{cardData.designation}</p>
          </TestCardSubTitle>
        </TestCardTitle>
        <TestCardContent active={active}>
          <p>{cardData.content}</p>
        </TestCardContent>
      </div>
      <TestCardQuoteimage>
        <img src={QuotesImage} alt="quotes" preload="true" />
      </TestCardQuoteimage>
      <MobileTestQuoteImage>
        <img src={MobileQuotesimage} alt="mobile-quotes" preload="true" />
      </MobileTestQuoteImage>
    </OurTestMonialCardWrapper>
  );
}
