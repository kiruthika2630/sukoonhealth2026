// eslint-disable-next-line no-unused-vars
import React from "react";
import { BlogContentWrapper } from "../blog/blogStyle";
import FacilitiesHeaderCard from "../facilitiesHeaderCard";
import Chhatarpur_blur from "../../images/blog-banner.png";
import ResponsiveBg from "../../images/facilities/chattarpur-bg.png";

export default function DisorderLocationContent() {
  return (
    <BlogContentWrapper>
      <FacilitiesHeaderCard
        headerImage={Chhatarpur_blur}
        title="Disorder Locations"
        subTitle="Find care near you"
        description={`Explore our locations and services available in your area.`}
        responsiveImage={ResponsiveBg}
        spanMargin="0.5rem 0"
      />
    </BlogContentWrapper>
  );
}
