// eslint-disable-next-line no-unused-vars
import React from "react";
import { chhatarpurExperienceData } from "../facilitiesCommon/arrayCommonData";
import {
  ChhatarpurCommonWrapper,
  CommonTitleWrapper,
} from "./chhatarpurCommonStyle";
import Title from "../../newDesignComponents/title";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";
import CommonCarousel from "./commonCarousel";

export default function ChhatarpurCommonSpace() {
  return (
    <MaxWidthContainer>
      <ChhatarpurCommonWrapper>
        <CommonTitleWrapper>
          <Title headerColor="#272727" title="Common Spaces" />
        </CommonTitleWrapper>
        <CommonCarousel dataObj={chhatarpurExperienceData} />
      </ChhatarpurCommonWrapper>
    </MaxWidthContainer>
  );
}
