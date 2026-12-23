import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import {
  DotItem,
  DotWrapper,
  SubClickArrow,
} from "../testimoialSection/testimonialSectionStyle";

import {
  ArrowMainWrapper,
  CommonSpaceSliderArrow,
  DelhiCarouselWrapper,
  DelhiSliderCustomArrow,
  DelhiSpaceSectionWrapper,
} from "./commonSpacesStyle";
import CommonSpaceCard from "./commonSpaceCard";

export default function DelhiCommonSpaces() {
  const [responsive] = React.useState({
    desktop: {
      breakpoint: { max: 3000, min: 1163 },
      items: 1,
      slidesToSlide: 1,
      partialVisibilityGutter: 0,
    },
    tablet: {
      breakpoint: { max: 1163, min: 464 },
      items: 1,
      slidesToSlide: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
      slidesToSlide: 1,
    },
  });
  const BtnPrevious = ({ rest }) => {
    return (
      <CommonSpaceSliderArrow
        initialCount={rest.carouselState.currentSlide === 0 ? true : false}
      >
        <svg
          width="10"
          height="10"
          viewBox="0 0 11 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 1L2 8.34426L10 15"
            stroke={
              rest.carouselState.currentSlide === 0 ? "#00000054" : "black"
            }
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </CommonSpaceSliderArrow>
    );
  };

  const BtnNext = ({ rest }) => {
    return (
      <CommonSpaceSliderArrow
        initialCount={
          rest.carouselState.totalItems ===
          rest.carouselState.currentSlide + rest.carouselState.slidesToShow
            ? true
            : false
        }
      >
        <svg
          width="10"
          height="10"
          viewBox="0 0 11 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 1L9 8.34426L1 15"
            stroke={
              rest.carouselState.totalItems ===
              rest.carouselState.currentSlide + rest.carouselState.slidesToShow
                ? "#00000054"
                : "black"
            }
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </CommonSpaceSliderArrow>
    );
  };
  const ButtonGroup = ({ next, previous, ...rest }) => {
    return (
      <ArrowMainWrapper>
        <DelhiSliderCustomArrow>
          <SubClickArrow onClick={() => previous()}>
            <BtnPrevious rest={rest} />
          </SubClickArrow>
          <SubClickArrow onClick={() => next()}>
            <BtnNext rest={rest} />
          </SubClickArrow>
        </DelhiSliderCustomArrow>
      </ArrowMainWrapper>
    );
  };

  const CustomDot = ({ onClick, ...rest }) => {
    const { active } = rest;
    return (
      <DotWrapper onClick={() => onClick()}>
        <DotItem active={active ? true : false} />
      </DotWrapper>
    );
  };
  return (
    <DelhiSpaceSectionWrapper>
      <DelhiCarouselWrapper>
        <Carousel
          swipeable={false}
          draggable={false}
          arrows={false}
          responsive={responsive}
          partialVisible
          renderDotsOutside
          renderButtonGroupOutside
          customDot={<CustomDot />}
          keyBoardControl
          customButtonGroup={<ButtonGroup />}
        >
          <CommonSpaceCard />
          <CommonSpaceCard />
          <CommonSpaceCard />
          <CommonSpaceCard />
        </Carousel>
      </DelhiCarouselWrapper>
    </DelhiSpaceSectionWrapper>
  );
}
