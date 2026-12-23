import React, { useCallback, useRef, useState } from "react";
import { chhatarpurOutdoorUpdatedArray } from "../facilitiesCommon/arrayCommonData";
import {
  OutDoorResponsiveDescription,
  OutDoorResponsiveImage,
  OutDoorResponsiveTitle,
  ResponsiveWrapper,
} from "./chhatarpurOutdoorStyle";
import {
  TestmonialSingleArrow,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialSliderArrow,
  TestmonialArrowDots,
  TestmonialDotWrapper,
  TestMonialRightArrow,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";

export default function ResponsiveOutDoor() {
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);

  const settings = {
    ref: sliderRef,
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0%",

    customPaging: function (i) {
      return <TestmonialDotItem active={i === activeSlide} />;
    },
    beforeChange: (current, next) => {
      setActiveSlide(next);
    },
    responsive: [
      {
        breakpoint: 1025,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "0%",
          autoplay: false,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "1.5%",
          autoplay: false,
        },
      },
    ],
  };

  const handlePrevArrowClick = useCallback(() => {
    sliderRef.current.slickPrev();
  }, [activeSlide, sliderRef]);

  const handleNextArrowClick = useCallback(() => {
    sliderRef.current.slickNext();
  }, [activeSlide, chhatarpurOutdoorUpdatedArray.length, sliderRef]);

  const handleDotClick = useCallback(
    (index) => {
      if (sliderRef.current) {
        sliderRef.current.slickGoTo(index);
      }
    },
    [sliderRef]
  );

  const generateDotClickHandler = useCallback(
    (index) => {
      return () => {
        handleDotClick(index);
      };
    },
    [handleDotClick]
  );

  return (
    <React.Fragment>
      <Slider {...settings}>
        {chhatarpurOutdoorUpdatedArray.map((outDoor, index) => (
          <ResponsiveWrapper key={index}>
            <OutDoorResponsiveImage>
              <img
                src={outDoor.mobileImage}
                alt={outDoor.altText}
                preload="true"
              />
              <OutDoorResponsiveTitle>{outDoor.title}</OutDoorResponsiveTitle>
            </OutDoorResponsiveImage>
            <OutDoorResponsiveDescription>
              {outDoor.description}
            </OutDoorResponsiveDescription>
          </ResponsiveWrapper>
        ))}
      </Slider>
      <TestmonialSliderArrow>
        <TestmonialCustomArrow>
          <TestmonialSingleArrow
            onClick={handlePrevArrowClick}
            active={sliderRef.current && activeSlide > 0}
          >
            <img src={LeftArrow} alt="left-arrow" preload="true" />
          </TestmonialSingleArrow>
          <TestmonialArrowDots>
            {chhatarpurOutdoorUpdatedArray.map((_, index) => (
              <TestmonialDotWrapper
                key={_.title}
                onClick={generateDotClickHandler(index)}
              >
                <TestmonialDotItem active={activeSlide === index} />
              </TestmonialDotWrapper>
            ))}
          </TestmonialArrowDots>
          <TestMonialRightArrow
            onClick={handleNextArrowClick}
            active={
              activeSlide < chhatarpurOutdoorUpdatedArray.length &&
              activeSlide !== chhatarpurOutdoorUpdatedArray.length - 1
            }
          >
            <img src={RightArrow} alt="right-arrow" preload="true" />
          </TestMonialRightArrow>
        </TestmonialCustomArrow>
      </TestmonialSliderArrow>
    </React.Fragment>
  );
}
