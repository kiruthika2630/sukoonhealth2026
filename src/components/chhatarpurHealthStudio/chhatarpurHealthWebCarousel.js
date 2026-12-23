import React, { useCallback, useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";
import { chhatarpurHealthStudioArray } from "../facilitiesCommon/arrayCommonData";
import {
  TestMonialRightArrow,
  TestmonialArrowDots,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialDotWrapper,
  TestmonialSingleArrow,
  TestmonialSliderArrow,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";
import ChhatarpurHealthCard from "./chhatarpurHealthCard";

export default function ChhatarpurHealthWebCarousel() {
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
          slidesToShow: 1.25,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "0%",
          autoplay: false,
        },
      },
    ],
  };

  const handlePrevArrowClick = useCallback(() => {
    if (window.innerWidth < 1025) {
      if (sliderRef.current && activeSlide > 0) {
        sliderRef.current.slickPrev();
      }
    } else {
      sliderRef.current.slickPrev();
    }
  }, [activeSlide, sliderRef]);

  const handleNextArrowClick = useCallback(() => {
    if (window.innerWidth < 1025) {
      if (sliderRef.current && activeSlide < chhatarpurHealthStudioArray.length - 1) {
        sliderRef.current.slickNext();
      }
    } else {
      sliderRef.current.slickNext();
    }
  }, [activeSlide, chhatarpurHealthStudioArray.length, sliderRef]);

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
        {chhatarpurHealthStudioArray.map((item, index) => (
          <div key={index}>
            <ChhatarpurHealthCard data={item} />
          </div>
        ))}{" "}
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
            {chhatarpurHealthStudioArray.map((_, index) => (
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
              activeSlide < chhatarpurHealthStudioArray.length &&
              activeSlide !== chhatarpurHealthStudioArray.length - 1
            }
          >
            <img src={RightArrow} alt="right-arrow" preload="true" />
          </TestMonialRightArrow>
        </TestmonialCustomArrow>
      </TestmonialSliderArrow>
    </React.Fragment>
  );
}
