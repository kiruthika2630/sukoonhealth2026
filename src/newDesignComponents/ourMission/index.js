import React from "react";
import {
  LeafBgWrapper,
  OurMissionTextWrapper,
  OurMissionWrapper,
} from "./ourMissionStyle";
import LeafBg from "../../newDesignImages/ourmission/leaf_bg.png";

export default function OurMissionComp() {
  return (
    <OurMissionWrapper>
      <OurMissionTextWrapper>
        <h2>Our Mission</h2>
        <p>
          To strive for excellence in inpatient psychiatric care, demonstrating
          exceptional outcomes through comprehensive, patient-centred care,
          innovative mental health treatments, continuous learning, a dedicated
          multidisciplinary team and state-of-the-art therapeutic mental health
          facilities.
        </p>{" "}
      </OurMissionTextWrapper>
      <LeafBgWrapper src={LeafBg} alt="" />
    </OurMissionWrapper>
  );
}
