import React from "react";
import { MainHeaderWrapper } from "../delhiHealthStudio/delhiHealthStudioStyle";
import { FacilitiesServiceHeaderText } from "../facilitiesServices/facilitiesServiceStyle";

import {
  GurgaonHealthStudioWrapper,
  HealthFirstContainer,
  HealthImageWrapper,
  HealthMainWrapper,
  HealthParagraphText,
  HealthSecondContainer,
  HealthSecondTextWrapper,
  HealthSubImageWrapper,
  HealthTextWrapper,
  SuperSubImageWrapper,
} from "./gurgaonHealthStudioStyle";

import FullyEquippedFirst from "../../images/gurgaonHealthStudio/fullyEquipped1.jpg";
import FullyEquippedSecond from "../../images/gurgaonHealthStudio/fullyEquipped2.jpg";
import FullyEquippedThird from "../../images/gurgaonHealthStudio/fullyEquipped3.jpg";

import YogaFirst from "../../images/gurgaonHealthStudio/yoga1.jpg";
import YogaSecond from "../../images/gurgaonHealthStudio/yoga2.jpg";
import YogaThird from "../../images/gurgaonHealthStudio/yoga3.jpg";

import SwimmingFirst from "../../images/gurgaonHealthStudio/swimming1.jpg";
import SwimmingSecond from "../../images/gurgaonHealthStudio/swimming2.jpg";
import SwimmingThird from "../../images/gurgaonHealthStudio/swimming3.jpg";

import PhysioOne from "../../images/gurgaonHealthStudio/physio1.jpg";
import PhysioTwo from "../../images/gurgaonHealthStudio/physio2.jpg";
import PhysioThree from "../../images/gurgaonHealthStudio/physio3.jpg";

export default function GurgaonHealthStudio() {
  const [healthStudioArray] = React.useState([
    {
      image: FullyEquippedFirst,
      subImages: FullyEquippedSecond,
      superSubImages: FullyEquippedThird,
      title: "Full Equipped Gym",
      subTitle: "",
      description:
        "Access professional guidance from our physiotherapists or fitness therapists when using our fully equipped gym, which includes cardio, strength, and movement equipment.",
    },
    {
      image: YogaFirst,
      subImages: YogaSecond,
      superSubImages: YogaThird,
      title: "Yoga Studio",
      subTitle: "(Indoor/Outdoor)",
      description:
        "Yoga is known to help with managing stress and depression and improving overall mental health. Guided by our qualified yoga instructors, you can practise yoga asanas in a recuperative environment and synergise your mind, body, and soul.",
    },
    {
      image: SwimmingFirst,
      subImages: SwimmingSecond,
      superSubImages: SwimmingThird,
      title: "Open Swimming Pool",
      subTitle: "",
      description:
        "Our swimming pool is designed keeping everyone’s safety in mind. We ensure regular hygiene checks and execute maintenance procedures to facilitate a safe and refreshing experience for all. So, take your daily morning swim or dip your feet in the pool while enjoying the calmness and tranquillity around you.",
    },
    {
      image: PhysioOne,
      subImages: PhysioTwo,
      superSubImages: PhysioThree,
      title: "Physiotherapy Room",
      subTitle: "",
      description:
        "We also boast of a highly professional physiotherapy room at Sukoon’s rehabilitation centres for drug addiction for a safe and effective recuperation process. Our licensed physiotherapists come with years of experience to help rejuvenate your mind and body while reducing your dependency on substances and improving your overall recovery process.",
    },
  ]);
  return (
    <GurgaonHealthStudioWrapper>
      <MainHeaderWrapper>
        <FacilitiesServiceHeaderText>Health Studio</FacilitiesServiceHeaderText>
      </MainHeaderWrapper>
      <HealthMainWrapper>
        {healthStudioArray.map((data, index) => (
          <React.Fragment key={data.title}>
            {index % 2 !== 0 ? (
              <HealthFirstContainer key={data.title}>
                <HealthTextWrapper>
                  <h2>{data.title}</h2>
                  <h2>{data.subTitle} </h2>
                  <HealthParagraphText
                    dangerouslySetInnerHTML={{ __html: data.description }}
                  ></HealthParagraphText>
                </HealthTextWrapper>

                <HealthImageWrapper>
                  <HealthSubImageWrapper>
                    <img alt="Yoga" src={data.image} />
                  </HealthSubImageWrapper>
                  <SuperSubImageWrapper>
                    <img alt="Yoga" src={data.subImages} />
                    <img alt="Yoga" src={data.superSubImages} />
                  </SuperSubImageWrapper>
                </HealthImageWrapper>
              </HealthFirstContainer>
            ) : (
              <HealthSecondContainer key={data.title}>
                <HealthSecondTextWrapper>
                  <h2>{data.title}</h2>
                  <HealthParagraphText
                    dangerouslySetInnerHTML={{ __html: data.description }}
                  ></HealthParagraphText>
                </HealthSecondTextWrapper>

                <HealthImageWrapper>
                  <HealthSubImageWrapper>
                    <img alt="Yoga" src={data.image} />
                  </HealthSubImageWrapper>
                  <SuperSubImageWrapper>
                    <img alt="Yoga" src={data.subImages} />
                    <img alt="Yoga" src={data.superSubImages} />
                  </SuperSubImageWrapper>
                </HealthImageWrapper>
              </HealthSecondContainer>
            )}
          </React.Fragment>
        ))}
      </HealthMainWrapper>
    </GurgaonHealthStudioWrapper>
  );
}
