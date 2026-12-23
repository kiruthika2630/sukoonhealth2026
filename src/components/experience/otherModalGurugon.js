import React from "react";
import { Interweave } from "interweave";

import OpdImage from "../../images/facilities/opd.png";
import {
  OtherExperienceImageSectionWrapper,
  OtherExperienceSectionWrapper,
  OtherExperiencetTextSectionWrapper,
} from "./experienceSectionStyle";

export default function OtherModalGurugon({ heading, headingpara, imageUrl }) {
  const [imageAltName] = React.useState("EXPERIENCE SECTION");
  return (
    <OtherExperienceSectionWrapper>
      <OtherExperiencetTextSectionWrapper>
        <h3>{heading ? heading : "Resident Lounges"}</h3>
        <p>
          <Interweave content={headingpara} />
        </p>
      </OtherExperiencetTextSectionWrapper>
      <OtherExperienceImageSectionWrapper>
        <img src={imageUrl ? imageUrl : OpdImage} alt={imageAltName} preload="true"/>
      </OtherExperienceImageSectionWrapper>
    </OtherExperienceSectionWrapper>
  );
}
