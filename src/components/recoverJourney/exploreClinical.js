import React from "react";
import { StaticImage } from "gatsby-plugin-image";

import {
  ExploreWeeklyContainer,
  ExploreWeeklyParagraphText,
  ExploreWeeklyTextWrapper,
  HeaderTextWrapper,
  MainImageWrapper,
} from "./recoveryStyle";

export default function ExploreRecoveryJourney() {
  const [title] = React.useState("Explore");
  return (
    <ExploreWeeklyContainer>
      <ExploreWeeklyTextWrapper>
        <HeaderTextWrapper>
          {title}
          <br />
          <span>Our Clinical Program</span>
        </HeaderTextWrapper>

        <ExploreWeeklyParagraphText>
          Sukoon Health &apos;s daily routine is more than just a collection of
          activities - it&apos;s a journey towards optimal health and wellness.
          Our team of experts works with you every step of the way, providing
          personalized guidance and support. Whether you&apos;re looking to
          reduce stress, improve your fitness, or manage a mental health
          condition, we&apos;re here to help you succeed. Sukoon Health&apos;s
          promise #BeBetter with Sukoon
        </ExploreWeeklyParagraphText>
      </ExploreWeeklyTextWrapper>
      <MainImageWrapper>
        <StaticImage
          alt="recovery image"
          src="../../images/recoveryJourney/recoveryLogo.png"
        />
      </MainImageWrapper>
    </ExploreWeeklyContainer>
  );
}
