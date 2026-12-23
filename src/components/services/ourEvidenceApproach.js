import React from "react";
import Title from "../../newDesignComponents/title";
import FitnessTherapy from "../../images/services/service_fitness.jpg";
import YogaTherapy from "../../images/services/service_yoga.png";
import ArtTherapy from "../../images/services/service_art.jpg";
import PhysioTherapy from "../../images/services/service_physio.jpg";
import ResponsiveFitness from "../../images/services/responsive_fitness.jpg";
import ResponsiveYoga from "../../images/services/responsive_yoga.jpg";
import ResponsiveArt from "../../images/services/responsive_art.jpg";
import ResponsivePhysio from "../../images/services/responsive_physio.jpg";
import Card from "../../newDesignComponents/ourLocation/card";
import { LocationsCardWrapper } from "../../newDesignComponents/ourLocation/style";

export default function OurEvidenceApproach() {
  const OurEvidenceArray = [
    {
      imagePath: FitnessTherapy,
      responsivePath: ResponsiveFitness,
      name: "Fitness Therapy",
      location: "Fitness Therapy",
      description:
        "A fully equipped gym with an instructor to ensure you get the physical activity required for recovery.",
    },
    {
      imagePath: YogaTherapy,
      responsivePath: ResponsiveYoga,
      name: "Yoga",
      location: "Yoga",
      description:
        "A gentle yet effective way to support your mental health, providing comfort and strength in your recovery journey.",
    },
    {
      imagePath: ArtTherapy,
      responsivePath: ResponsiveArt,
      name: "Art Therapy",
      location: "Art Therapy",
      description:
        "Art provides a non-verbal outlet for expressing feelings and emotions that may be difficult to articulate verbally.",
    },
    {
      imagePath: PhysioTherapy,
      responsivePath: ResponsivePhysio,
      name: "Physiotherapy",
      location: "Physiotherapy",
      description:
        "Through tailored exercises, it reduces stress levels, and fosters relaxation, promoting mental clarity.",
    },
  ];
  return (
    <React.Fragment>
      <Title
        headerColor="#272727"
        title="Our evidence-based approach"
        subTitle="Our evidence-based approach to treatment ensures holistic care with the following services "
      />{" "}
      <LocationsCardWrapper>
        {OurEvidenceArray.map((item, index) => (
          <React.Fragment key={item.name}>
            <Card dataObj={item} gapCardTitle={index} cusHeight />
          </React.Fragment>
        ))}
      </LocationsCardWrapper>
    </React.Fragment>
  );
}
