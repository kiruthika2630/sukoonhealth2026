import React, { useCallback, useRef } from "react";
import { chhatarpurHealthStudioResponsiveArray } from "../facilitiesCommon/arrayCommonData";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";
import {
  TestMonialRightArrow,
  TestmonialArrowDots,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialDotWrapper,
  TestmonialSingleArrow,
  TestmonialSliderArrow,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";
import ChhatarpurCommonCard from "../chhatarpurCommonSpaces/chhatarpurCommonCard";

const ChhatarpurHealthResponsive = () => {
  const [activeSlide, setActiveSlide] = React.useState(0);
  const sliderRef = useRef(null);
  const settings = {
    ref: sliderRef,
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "5%",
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
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "0%",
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
  }, [activeSlide, chhatarpurHealthStudioResponsiveArray.length, sliderRef]);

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
    <>
      <Slider {...settings}>
        {chhatarpurHealthStudioResponsiveArray.map((item, index) => (
          <ChhatarpurCommonCard
            key={index}
            data={item}
            active={index === activeSlide}
          />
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
            {chhatarpurHealthStudioResponsiveArray.map((_, index) => (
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
              activeSlide < chhatarpurHealthStudioResponsiveArray.length &&
              activeSlide !== chhatarpurHealthStudioResponsiveArray.length - 1
            }
          >
            <img src={RightArrow} alt="right-arrow" preload="true" />
          </TestMonialRightArrow>
        </TestmonialCustomArrow>
      </TestmonialSliderArrow>
    </>
  );
};

export default ChhatarpurHealthResponsive;
