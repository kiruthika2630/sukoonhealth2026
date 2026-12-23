import React from "react";
import {
  CardTextWrapper,
  CommonImageCard,
  CommonSpaceCardWrapper,
  DelhiCommonSpaceHeader,
} from "./commonSpacesStyle";
import CommonSpaceImage from "../../images/facilities/Delhi-facility/commonSpace.png";

export default function CommonSpaceCard() {
  const [headerTitle] = React.useState("Common Spaces");
  return (
    <CommonSpaceCardWrapper>
      <CardTextWrapper>
        <DelhiCommonSpaceHeader>
          <h4>{headerTitle}</h4>
        </DelhiCommonSpaceHeader>
        <h5>Therapy Room</h5>
        <p>
          state of the art, overlooking the pool, safe space to talk about
          yourself
        </p>
      </CardTextWrapper>
      <CommonImageCard>
        <img src={CommonSpaceImage} alt="common space img" preload="true"/>
      </CommonImageCard>
    </CommonSpaceCardWrapper>
  );
}
