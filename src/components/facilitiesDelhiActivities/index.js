import React from "react";
import { DelhiActivitiesArray } from "../facilitiesCommon/arrayCommonData";
import {
  FacilityDot,
  FacilityDotSpan,
} from "../facilitiesCommon/facilitiesCommonStyle";
import {
  ActivitesContentWrapper,
  ActivitesWrapper,
  ActivitiesCategory,
  ActivitiesImageWrapper,
  ActivitiesInnerWrapper,
  ActivitiesMainHeaderWrapper,
  MainSubHeaderWrapper,
  SubFirstImageWrapper,
  SubSecondImageWrapper,
} from "./facilitiesDelhiActivitiesStyle";
import SukoonDot from "../../images/facilities/Delhi-facility/sukoonDot.png";
import ActivityFirst from "../../images/facilities/Delhi-facility/activities1.png";
import ActivitySecond from "../../images/facilities/Delhi-facility/activities2.png";
import ActivityFirstMobile from "../../images/facilities/Delhi-facility/activity1M.png";
import ActivitySecondMobile from "../../images/facilities/Delhi-facility/activity2M.png";
import {
  OutDoorImageMobile,
  OutDoorImageWeb,
} from "../facilityOutdoor/facilityOutdoorStyle";

function DelhiActivities() {
  const [title] = React.useState("Activities");
  const ActivitiesContent = () => (
    <ActivitesContentWrapper>
      <ActivitiesMainHeaderWrapper>Activities</ActivitiesMainHeaderWrapper>
      {DelhiActivitiesArray?.length > 0 ? (
        DelhiActivitiesArray.map((activities) => (
          <ActivitiesCategory key={activities.categories}>
            <FacilityDot>
              <FacilityDotSpan src={SukoonDot} />
            </FacilityDot>
            <p> {activities.categories} </p>
          </ActivitiesCategory>
        ))
      ) : (
        <div></div>
      )}
    </ActivitesContentWrapper>
  );

  const ImageFirst = () => (
    <SubFirstImageWrapper>
      <OutDoorImageWeb>
        <img alt="activities first" src={ActivityFirst} />
      </OutDoorImageWeb>
      <OutDoorImageMobile>
        <img alt="activities first" src={ActivityFirstMobile} preload="true"/>
      </OutDoorImageMobile>
    </SubFirstImageWrapper>
  );

  const SecondImage = () => (
    <SubSecondImageWrapper>
      <OutDoorImageWeb>
        <img alt="activities second" src={ActivitySecond} />
      </OutDoorImageWeb>
      <OutDoorImageMobile>
        <img alt="activities second" src={ActivitySecondMobile} />
      </OutDoorImageMobile>
    </SubSecondImageWrapper>
  );
  return (
    <ActivitesWrapper>
      <ActivitiesInnerWrapper>
        <ActivitiesContent />
        <ActivitiesImageWrapper>
          <MainSubHeaderWrapper>{title}</MainSubHeaderWrapper>
          <ImageFirst />
          <SecondImage />
        </ActivitiesImageWrapper>
      </ActivitiesInnerWrapper>
    </ActivitesWrapper>
  );
}

export default DelhiActivities;
