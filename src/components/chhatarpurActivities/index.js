import React, { useCallback, useRef } from "react";
import {
  ActivitiesContentWrapper,
  ActivitiesHeaderWrapper,
  ActivitiesMainContainer,
  ActivitiesResponsiveWrapper,
  CarouselCardWrapper,
} from "./chhatarpurActivitiesStyle";
import { ChhatarpurActivitiesArray } from "../facilitiesCommon/arrayCommonData";
import ResponsiveActivities from "./responsiveActivities";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";
import {
  ResponsiveArrow,
  TestMonialRightArrow,
  TestmonialArrowDots,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialDotWrapper,
  TestmonialSingleArrow,
  TestmonialSliderArrow,
  WebArrow,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";
import MidResponsiveLeftArrow from "../../images/ourTestimonial/testimonial_resp_left_arrow_1199.svg";
import MidResponsiveRightArrow from "../../images/ourTestimonial/testimonial_resp_right_arrow_1199.svg";

export default function ChhatarpurActivities() {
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
    centerPadding: "0%",
    // autoplay: true,
    // autoplaySpeed: 3000,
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
          centerPadding: "0%",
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
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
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
  }, [activeSlide, ChhatarpurActivitiesArray.length, sliderRef]);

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
    <MaxWidthContainer>
      <ActivitiesMainContainer>
        <ActivitiesHeaderWrapper>
          <h2 style={{fontFamily: "inherit", fontSize: "inherit", margin: 0}}><span style={{fontSize: "clamp(28px, 3vw, 48px)"}}>Going the Extra Mile for Every Resident</span></h2>
          <p>
            We go beyond rehabilitation.<br/><br/>
            From wellness and recreation to meaningful social engagement, every element of life at our rehabilitation centre is designed to support holistic recovery.
          </p>
        </ActivitiesHeaderWrapper>
        <div>
          <ActivitiesContentWrapper>
            <Slider {...settings}>
              {ChhatarpurActivitiesArray.map((item, index) => (
                <CarouselCardWrapper key={index}>
                  <h5>{item.title}</h5>
                  <img
                    src={item.imageUrl}
                    alt={item.altText}
                    preload="true"
                  />
                  {/* <p>{item.description}</p> */}
                </CarouselCardWrapper>
              ))}
            </Slider>
            <TestmonialSliderArrow>
              <TestmonialCustomArrow>
                <TestmonialSingleArrow
                  onClick={handlePrevArrowClick}
                  active={sliderRef.current && activeSlide > 0}
                >
                  <WebArrow src={LeftArrow} alt="left-arrow" />
                  <ResponsiveArrow
                    src={MidResponsiveLeftArrow}
                    alt="left-arrow"
                  />
                </TestmonialSingleArrow>
                <TestmonialArrowDots>
                  {ChhatarpurActivitiesArray.map((_, index) => (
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
                    activeSlide < ChhatarpurActivitiesArray.length &&
                    activeSlide !== ChhatarpurActivitiesArray.length - 1
                  }
                >
                  <WebArrow src={RightArrow} alt="right-arrow" />
                  <ResponsiveArrow
                    src={MidResponsiveRightArrow}
                    alt="right-arrow"
                  />
                </TestMonialRightArrow>
              </TestmonialCustomArrow>
            </TestmonialSliderArrow>
          </ActivitiesContentWrapper>
        </div>
        <ActivitiesResponsiveWrapper>
          <ResponsiveActivities dataArray={ChhatarpurActivitiesArray} />
        </ActivitiesResponsiveWrapper>
      </ActivitiesMainContainer>
    </MaxWidthContainer>
  );
}
