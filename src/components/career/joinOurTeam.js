// eslint-disable-next-line no-unused-vars
import React from "react";
import CloudinaryImage from "../CloudinaryImage";
import { CareerSectionWrapper, CareerImageWrapper } from "./careerStyle";
import CareerHeader from "./careerHeader";
export default function JoinOurTeam() {
  return (
    <CareerSectionWrapper>
      <CareerHeader />
      <CareerImageWrapper>
        <CloudinaryImage
          alt="career image"
          src="../../images/career/careerImage.svg"
        />
      </CareerImageWrapper>
    </CareerSectionWrapper>
  );
}
