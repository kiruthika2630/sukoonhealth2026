// eslint-disable-next-line no-unused-vars
import React from "react";
import Title from "../../newDesignComponents/title";
import {
  ChhatarpurSpaceDesignWrapper,
  SpaceDesignContentWrapper,
  SpaceDesignDot,
  SpaceDesignListWrapper,
  SpaceDesignWrapper,
  SpaceImageWrapper,
  SpaceResponsiveImageWrapper,
} from "./chhatarpurSpaceDesignStyle";
import SpaceDesignImage from "../../images/facilities/chhatarpur-facility/space_designed_for_recovery.svg";
import ResponsiveSpaceDesignImage from "../../images/facilities/chhatarpur-facility/responsive_space_designed.svg";
import {
  SpaceDesignArray,
  SpaceSubDesignArray,
} from "../facilitiesCommon/arrayCommonData";
import FacilitiesDot from "../../images/facilities/facilities-list-dot.svg";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";
export default function ChhatarpurSpaceDesign() {
  return (
    <MaxWidthContainer>
      <ChhatarpurSpaceDesignWrapper>
        <Title
          headerColor="#272727"
          title="Space Designed for Recovery"
          mobResponsiveFont="24px"
        />
        <SpaceDesignContentWrapper>
          <SpaceImageWrapper src={SpaceDesignImage} alt="space-design" />
          <SpaceResponsiveImageWrapper
            src={ResponsiveSpaceDesignImage}
            alt="space-design"
          />
        </SpaceDesignContentWrapper>
        <SpaceDesignWrapper>
          <SpaceDesignListWrapper>
            {SpaceDesignArray.map((data, index) => (
              <p key={index}>
                <span>
                  <SpaceDesignDot src={FacilitiesDot} alt="facilities-dot" />
                </span>
                {data.title}
              </p>
            ))}
          </SpaceDesignListWrapper>
          <SpaceDesignListWrapper secondRow>
            {SpaceSubDesignArray.map((data, index) => (
              <p key={index}>
                <span>
                  <SpaceDesignDot src={FacilitiesDot} alt="facilities-dot" />
                </span>
                {data.title}
              </p>
            ))}
          </SpaceDesignListWrapper>
        </SpaceDesignWrapper>
      </ChhatarpurSpaceDesignWrapper>
    </MaxWidthContainer>
  );
}
