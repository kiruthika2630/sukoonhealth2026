// eslint-disable-next-line no-unused-vars
import React, { useState, useRef, useCallback } from "react";
import {
  OurTestiMonialSectionWrapper,
  OurTestiMonialTitleWrapper,
  ReactSlickContainer,
  ResponsiveArrow,
  TestMonialRightArrow,
  TestmonialArrowDots,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialDotWrapper,
  TestmonialSingleArrow,
  TestmonialSliderArrow,
  WebArrow,
} from "./ourTestimonialStyle";
import Title from "../title";
import TitleImage from "../../images/ourTestimonial/testmonial-title.svg";
import OurTestmonialCard from "./ourTestmonialCard";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";
import MidResponsiveLeftArrow from "../../images/ourTestimonial/testimonial_resp_left_arrow_1199.svg";
import MidResponsiveRightArrow from "../../images/ourTestimonial/testimonial_resp_right_arrow_1199.svg";
import { testmonialsArray } from "../arrayNewData/arrayNewData";
import useHasMounted from "../../utils/useHasMounted";

export default function OurTestiMonial({
  locationProp,
  testmonialsArr = testmonialsArray,
  disorderPage,
  disorderTestimonialsArr,
  disorderPageTitle,
  disorderPageSubTitle,
}) {
  const testimonialArray = disorderPage
    ? disorderTestimonialsArr
    : testmonialsArr;
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);
  const hasMounted = useHasMounted();

  const settings = {
    ref: sliderRef,
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "15%",
    autoplay: true,
    autoplaySpeed: 3000,
    customPaging: function (i) {
      return <TestmonialDotItem active={i === activeSlide} />;
    },
    beforeChange: (current, next) => {
      setActiveSlide(next);
    },
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "15%",
          autoplay: true,
          autoplaySpeed: 3000,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "15%",
          autoplay: false,
          autoplaySpeed: 3000,
        },
      },
      {
        breakpoint: 769,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "0%",
          autoplay: true,
          autoplaySpeed: 3000,
        },
      },
      {
        breakpoint: 400,
        settings: {
          slidesToShow: 1.12,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0%",
          autoplay: true,
          autoplaySpeed: 3000,
        },
      },
    ],
  };

  const handlePrevArrowClick = useCallback(() => {
    sliderRef.current.slickPrev();
  }, [activeSlide, sliderRef]);

  const handleNextArrowClick = useCallback(() => {
    sliderRef.current.slickNext();
  }, [activeSlide, testimonialArray.length, sliderRef]);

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
    <OurTestiMonialSectionWrapper>
      <OurTestiMonialTitleWrapper
        locationProp={locationProp}
        disorderPage={disorderPage}
      >
        <Title
          title={
            disorderPageTitle ? disorderPageTitle : "Sukoon Recovery Stories"
          }
          subTitle={
            disorderPageSubTitle
              ? disorderPageSubTitle
              : "A testament to our holistic mental health treatments."
          }
          disorderPage={disorderPage}
        />
        <img src={TitleImage} alt="title" loading="lazy" />
      </OurTestiMonialTitleWrapper>
      <ReactSlickContainer>
        {hasMounted ? (
          <Slider {...settings}>
            {testimonialArray.map((item, index) => (
              <OurTestmonialCard
                key={item}
                cardData={item}
                active={index === activeSlide}
              />
            ))}
          </Slider>
        ) : (
          testimonialArray.slice(0, 1).map((item) => (
            <OurTestmonialCard key={item} cardData={item} active />
          ))
        )}
      </ReactSlickContainer>
      <TestmonialSliderArrow locationProp={locationProp}>
        <TestmonialCustomArrow>
          <TestmonialSingleArrow
            onClick={handlePrevArrowClick}
            active={sliderRef.current && activeSlide > 0}
          >
            <WebArrow src={LeftArrow} alt="left-arrow" />
            <ResponsiveArrow src={MidResponsiveLeftArrow} alt="left-arrow" />
          </TestmonialSingleArrow>
          <TestmonialArrowDots>
            {testimonialArray
              .slice(
                0,
                testimonialArray.length > 15
                  ? testimonialArray.length - 3
                  : testimonialArray.length
              )
              .map((_, index) => (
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
              activeSlide < testimonialArray.length &&
              activeSlide !== testimonialArray.length - 1
            }
          >
            <WebArrow src={RightArrow} alt="right-arrow" />
            <ResponsiveArrow src={MidResponsiveRightArrow} alt="right-arrow" />
          </TestMonialRightArrow>
        </TestmonialCustomArrow>
      </TestmonialSliderArrow>
    </OurTestiMonialSectionWrapper>
  );
}
