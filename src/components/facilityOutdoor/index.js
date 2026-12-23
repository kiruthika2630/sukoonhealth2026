import React from "react";
import {
  ImageMainWrapper,
  OutDoorHeaderText,
  OutDoorHeaderWrapper,
  OutDoorImageMobile,
  OutDoorImageWeb,
  OutDoorSectionWrapper,
  OutdoorContentWrapper,
  SubImageWrapper,
} from "./facilityOutdoorStyle";
import { CommonSectionWrapper } from "../facilitiesCommon/facilitiesCommonStyle";
import {
  OutDoorArray,
  ChattOutDoorArray,
} from "../facilitiesCommon/arrayCommonData";
import { Interweave } from "interweave";

export default function OutDoorComponent({ forScreen }) {
  const [outDoorArr] = React.useState(
    forScreen === "Chhatarpur" ? ChattOutDoorArray : OutDoorArray
  );
  return (
    <OutDoorSectionWrapper responsiveMargin>
      <CommonSectionWrapper padding="0">
        <OutDoorHeaderWrapper>
          <OutDoorHeaderText>Outdoor Spaces</OutDoorHeaderText>
        </OutDoorHeaderWrapper>

        <ImageMainWrapper responsiveWidth="100%">
          {outDoorArr?.length > 0 ? (
            outDoorArr.map((outdoorData, index) => (
              <SubImageWrapper firstImg={index === 0} key={outdoorData.title}>
                <OutDoorImageWeb>
                  <img src={outdoorData.image} alt="out-door" />
                </OutDoorImageWeb>
                <OutDoorImageMobile>
                  <img src={outdoorData.mobileImage} alt="out-door" />
                </OutDoorImageMobile>
                <OutdoorContentWrapper>
                  <h5>{outdoorData.title}</h5>
                  <p>
                    <Interweave content={outdoorData.description} />
                  </p>
                </OutdoorContentWrapper>
              </SubImageWrapper>
            ))
          ) : (
            <div></div>
          )}
        </ImageMainWrapper>
      </CommonSectionWrapper>
    </OutDoorSectionWrapper>
  );
}
