import React from "react";
import { Interweave } from "interweave";
import {
  CommonSpaceContentWrapper,
  MainImageWrapper,
  OtherExperienceImageSectionWrapper,
  OtherExperienceSectionWrapper,
  OtherExperiencetTextSectionWrapper,
  SubDivWrapper,
  SubImageWrapper,
} from "./experienceSectionStyle";

export default function OtherModalContent({
  title,
  description,
  firstImage,
  secondImage,
  thirdImage,
}) {
  const [imageAltName] = React.useState("common space");
  return (
    <OtherExperienceSectionWrapper>
      <OtherExperiencetTextSectionWrapper>
        <MainImageWrapper>
          <SubDivWrapper>
            <img src={firstImage} alt={imageAltName} preload="true"/>
          </SubDivWrapper>
          <SubImageWrapper fillheight>
            <img src={secondImage} alt={imageAltName} preload="true"/>

            <CommonSpaceContentWrapper>
              <img src={thirdImage} alt={imageAltName} preload="true"/>
            </CommonSpaceContentWrapper>
          </SubImageWrapper>
        </MainImageWrapper>
      </OtherExperiencetTextSectionWrapper>

      <OtherExperienceImageSectionWrapper>
        <div>
          <h5>{title}</h5>
          <p>
            <Interweave content={description} />
          </p>
        </div>
      </OtherExperienceImageSectionWrapper>
    </OtherExperienceSectionWrapper>
  );
}
