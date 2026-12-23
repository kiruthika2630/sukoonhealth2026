// eslint-disable-next-line no-unused-vars
import React from "react";
import CloudinaryImage from "../CloudinaryImage";
import {
  ExploreContainer,
  ExploreSukoonParagraphText,
  ImageWrapper,
  ExploreSukoonTextWrapper,
  FlowerImage,
} from "./exploreStyle";
import SecondaryHeaderTitle from "../secondaryHeaderTitle";

export default function ExploreSukoon() {
  return (
    <ExploreContainer>
      <div>
        <FlowerImage>
          <CloudinaryImage
            alt="flower image"
            src="../../images/exploreSukoon/flower.png"
          />
        </FlowerImage>

        <ImageWrapper>
          <CloudinaryImage
            alt="explore sukoon"
            src="../../images/exploreSukoon/explore.png"
          />
        </ImageWrapper>
      </div>
      <ExploreSukoonTextWrapper>
        <SecondaryHeaderTitle
          title="Sukoon Guaranteed"
          subTitle="With our Weekly Routine"
        />

        <ExploreSukoonParagraphText>
          Specially curated to make your stay at our rehab centres in Delhi most
          effective, engaging and therapeutic, our weekly routine focuses on
          physical and mental health along with regular treatment and
          consultation to recover from addiction.{" "}
        </ExploreSukoonParagraphText>
      </ExploreSukoonTextWrapper>
    </ExploreContainer>
  );
}
