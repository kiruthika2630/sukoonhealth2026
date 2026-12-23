import React from "react";
import {
  CareerSectionParagraphText,
  CareerSectionTextWrapper,
  SecondaryTitleWrapper,
} from "./careerStyle";
function CareerHeader() {
  const [title] = React.useState("Our Team");
  return (
    <CareerSectionTextWrapper>
      <div>
        <SecondaryTitleWrapper>
          Join
          <span>{title}</span>
        </SecondaryTitleWrapper>
      </div>
      <CareerSectionParagraphText>
        The objective of the Sukoon Health is to attract top talent by
        showcasing its dynamic work environment, highlighting career
        opportunities, and conveying the commitment to employee growth and
        fulfilment. We are looking for highly talented professionals and
        clinicians seeking meaningful and fulfilling careers who value impact,
        innovation, collaboration, and personal growth, and those who are drawn
        to an organisation that empower individuals, encourage creativity, and
        provide a supportive work culture.
      </CareerSectionParagraphText>
    </CareerSectionTextWrapper>
  );
}

export default CareerHeader;
