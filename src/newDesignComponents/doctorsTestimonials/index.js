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
} from "../ourTestimonials/ourTestimonialStyle";
import Title from "../title";
import TitleImage from "../../images/ourTestimonial/testmonial-title.svg";
import OurTestmonialCard from "../ourTestimonials/ourTestmonialCard";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";
import MidResponsiveLeftArrow from "../../images/ourTestimonial/testimonial_resp_left_arrow_1199.svg";
import MidResponsiveRightArrow from "../../images/ourTestimonial/testimonial_resp_right_arrow_1199.svg";
import { doctorTestmonialsArr } from "../arrayNewData/arrayNewData";

export default function DoctorsTestimonials(props) {
  const { disorderPage, disorderTestimonialSubTitle } = props;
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
  }, [activeSlide, doctorTestmonialsArr.length, sliderRef]);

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
      <OurTestiMonialTitleWrapper>
        <Title
          title="What do Clinical Experts say about Sukoon Health"
          subTitle={disorderPage ? disorderTestimonialSubTitle : ""}
          disorderPage={disorderPage}
        />
        <img src={TitleImage} alt="title" loading="lazy" />
      </OurTestiMonialTitleWrapper>
      <ReactSlickContainer>
        <Slider {...settings}>
          {doctorTestmonialsArr.map((item, index) => (
            <OurTestmonialCard
              key={item}
              cardData={item}
              active={index === activeSlide}
            />
          ))}
        </Slider>
      </ReactSlickContainer>
      <TestmonialSliderArrow>
        <TestmonialCustomArrow>
          <TestmonialSingleArrow
            onClick={handlePrevArrowClick}
            active={sliderRef.current && activeSlide > 0}
          >
            <WebArrow src={LeftArrow} alt="left-arrow" />
            <ResponsiveArrow src={MidResponsiveLeftArrow} alt="left-arrow" />
          </TestmonialSingleArrow>
          <TestmonialArrowDots>
            {doctorTestmonialsArr.map((_, index) => (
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
              activeSlide < doctorTestmonialsArr.length &&
              activeSlide !== doctorTestmonialsArr.length - 1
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
