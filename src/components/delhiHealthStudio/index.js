import React from "react";
import { CommonSectionWrapper } from "../facilitiesCommon/facilitiesCommonStyle";

import { FacilitiesServiceHeaderText } from "../facilitiesServices/facilitiesServiceStyle";
import {
  DelhiCardDescription,
  DelhiCardWrapper,
  DelhiHealthStudioWrapper,
  HealthHeaderWrapper,
  MainHeaderWrapper,
} from "./delhiHealthStudioStyle";

import GymImage from "../../images/facilities/Delhi-facility/health1.png";
import YogaImage from "../../images/facilities/Delhi-facility/health2.png";
import SwimmingImage from "../../images/facilities/Delhi-facility/health3.png";
import PhysioImage from "../../images/facilities/Delhi-facility/health4.png";

export default function DelhiHealthStudio() {
  const [delhiHealthArray] = React.useState([
    {
      image: GymImage,
      title: "Fully equipped Gym",
      subtitle: "",
      content:
        "Create to integrate with nature, gym has ambient natural sunlight, elliptical and crosstrainer to weights for strength training",
    },
    {
      image: YogaImage,
      title: "YOGA STUDIO",
      subtitle: "(INDOOR/OUTDOOR)",
      content:
        "Reconnect with yourself in the quiet and solitude of the chirping birds",
    },
    {
      image: SwimmingImage,
      title: "SWIMMING POOL",
      subtitle: "",
      content: "Relax, rejuvenate",
    },
    {
      image: PhysioImage,
      title: "Physiotherapy Room",
      subtitle: "",
      content: "Dedicated space to support your needs",
    },
  ]);
  return (
    <CommonSectionWrapper width="90%" margin>
      <MainHeaderWrapper>
        <FacilitiesServiceHeaderText>Health Studio</FacilitiesServiceHeaderText>
      </MainHeaderWrapper>
      <DelhiHealthStudioWrapper styleFor="">
        {delhiHealthArray?.length > 0 ? (
          delhiHealthArray.map((cardData) => (
            <DelhiCardWrapper key={cardData.title}>
              <img alt={cardData.title} src={cardData.image} preload="true"/>
              <HealthHeaderWrapper>
                {cardData.title} <span> {cardData.subtitle} </span>{" "}
              </HealthHeaderWrapper>
              <DelhiCardDescription>{cardData.content}</DelhiCardDescription>
            </DelhiCardWrapper>
          ))
        ) : (
          <div></div>
        )}
      </DelhiHealthStudioWrapper>
    </CommonSectionWrapper>
  );
}
