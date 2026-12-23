import React, { useCallback, useRef, useState } from "react";
import {
  D2RResponsiveDescription,
  D2RResponsiveImage,
  D2RResponsiveTitle,
  ResponsiveD2RSlider,
  ResponsiveWrapper,
} from "./d2rUniqueStyle";
import {
  TestmonialSingleArrow,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialSliderArrow,
  TestmonialArrowDots,
  TestmonialDotWrapper,
  TestMonialRightArrow,
} from "../ourTestimonials/ourTestimonialStyle";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";

export default function ResponsiveD2R({D2RUniqueArray}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);

  const settings = {
    ref: sliderRef,
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: "0",
    variableWidth: false,

    customPaging: function (i) {
      return <TestmonialDotItem active={i === activeSlide} />;
    },
    beforeChange: (current, next) => {
      setActiveSlide(next);
    },
  };

  const handlePrevArrowClick = useCallback(() => {
    sliderRef.current.slickPrev();
  }, [activeSlide, sliderRef]);

  const handleNextArrowClick = useCallback(() => {
    sliderRef.current.slickNext();
  }, [activeSlide, D2RUniqueArray.length, sliderRef]);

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
      <ResponsiveD2RSlider>
        <Slider {...settings}>
          {D2RUniqueArray.map((item, index) => (
            <ResponsiveWrapper key={index}>
              <D2RResponsiveImage>
                <img src={item.mobileImage} alt={item.altText} preload="true" />
                <D2RResponsiveTitle>
                  {item.title}
                </D2RResponsiveTitle>
              </D2RResponsiveImage>
              <D2RResponsiveDescription>
                {item.description}
              </D2RResponsiveDescription>
            </ResponsiveWrapper>
          ))}
        </Slider>
      </ResponsiveD2RSlider>
      <TestmonialSliderArrow>
        <TestmonialCustomArrow>
          <TestmonialSingleArrow
            onClick={handlePrevArrowClick}
            active={sliderRef.current && activeSlide > 0}
          >
            <img src={LeftArrow} alt="left-arrow" preload="true" />
          </TestmonialSingleArrow>
          <TestmonialArrowDots>
            {D2RUniqueArray.map((_, index) => (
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
              activeSlide < D2RUniqueArray.length &&
              activeSlide !== D2RUniqueArray.length - 1
            }
          >
            <img src={RightArrow} alt="right-arrow" preload="true" />
          </TestMonialRightArrow>
        </TestmonialCustomArrow>
      </TestmonialSliderArrow>
    </React.Fragment>
  );
}
