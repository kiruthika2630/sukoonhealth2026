// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  CommonSectionWrapper,
  DiningWrapper,
  ComfortTitleWrapper,
} from "./facilitiesCommonStyle";

import DiningFirst from "../../images/facilities/chhatarpur-facility/dining_cafe.jpg";
import DiningSecond from "../../images/facilities/chhatarpur-facility/dining_room_service.webp";
import DiningThird from "../../images/facilities/chhatarpur-facility/dining_wellness_cafe.jpg";
import DiningFourth from "../../images/facilities/chhatarpur-facility/dining_al_fresco.jpg";
import Title from "../../newDesignComponents/title";
import { LocationsCardWrapper } from "../../newDesignComponents/ourLocation/style";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";

import ResponsiveDiningFirst from "../../images/facilities/chhatarpur-facility/dining_cafe_mob.jpg";
import ResponsiveDiningSecond from "../../images/facilities/chhatarpur-facility/dining_room_service_mob.jpg";
import ResponsiveDiningThird from "../../images/facilities/chhatarpur-facility/dining_wellness_mob.jpg";
import ResponsiveDiningFourth from "../../images/facilities/chhatarpur-facility/dining_al_fresco_mob.jpg";
import DiningCard from "./diningCard";

const DiningImageArray = [
  {
    id: 1,
    imagePath: DiningFirst,
    name: "Cafe",
    description: `Visit our cafe, the perfect place to relax and indulge in scrumptious and nutritious food from around the world.`,
    displayText: false,
    location: "Cafe",
    responsiveImagePath: ResponsiveDiningFirst,
  },
  {
    id: 2,
    imagePath: DiningSecond,
    name: "Room Service",
    description: `Satiate your hunger whenever you please. With our room service option, nutritious and delectable meals are just a call away.`,
    displayText: false,
    location: "Room Service",
    responsiveImagePath: ResponsiveDiningSecond,
  },
  {
    id: 3,
    imagePath: DiningThird,
    name: "Wellness Cafe",
    description: `You don’t need to choose between healthy and delicious food with our creatively-devised mocktails and snacks at our wellness cafe.`,
    displayText: false,
    location: "Wellness Cafe",
    responsiveImagePath: ResponsiveDiningThird,
  },
  {
    id: 4,
    imagePath: DiningFourth,
    name: "Al-Fresco Dining",
    description: `Our open-air dining area offers nutritious meals for brunch, lunch and dinner. Enjoy your food in the comfort of our lounge-seating while amidst beautiful greenery.`,
    displayText: false,
    location: "Al-Fresco Dining",
    responsiveImagePath: ResponsiveDiningFourth,
  },
];

export default function Dining() {
  return (
    <MaxWidthContainer>
      <CommonSectionWrapper margin width="auto" delhiPadding>
        <ComfortTitleWrapper>
          <Title
            headerColor="#272727"
            title="Comfort meets Exceptional Care"
            subTitle="At the Sukoon Recovery Centres, every resident has access to numerous dining areas, massage rooms, jacuzzis, steam rooms, and more."
          />
        </ComfortTitleWrapper>
        <DiningWrapper>
          <h5>Dining</h5>
          <p>
            Our clinical nutritionist helps residents create personalised meal
            plans involving a freshly prepared variety of Indian and continental
            dishes
          </p>
          {/* <Title
            title="Dining"
            subTitle="Our clinical nutritionist helps residents create personalised meal plans involving a freshly prepared variety of Indian and continental dishes"
          /> */}
        </DiningWrapper>
        <LocationsCardWrapper cusPadding>
          {DiningImageArray?.length > 0
            ? DiningImageArray.map((dining, index) => (
                <DiningCard
                  key={index}
                  dataObj={dining}
                  gapCardTitle={index}
                  cusHeight
                  noCardFlip
                />
              ))
            : ""}
        </LocationsCardWrapper>
      </CommonSectionWrapper>
    </MaxWidthContainer>
  );
}
