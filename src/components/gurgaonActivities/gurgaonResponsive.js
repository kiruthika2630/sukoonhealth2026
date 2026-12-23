import React, { useCallback, useRef, useState } from "react";
import {
  ActiveOpdTextSection,
  OutpatientCardWrapper,
} from "./gurgaonChhatarpurStyle";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  TestMonialRightArrow,
  TestmonialArrowDots,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialDotWrapper,
  TestmonialSingleArrow,
  TestmonialSliderArrow,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";

export default function GurgaonResponsive({ dataArr }) {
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
          centerPadding: "20px",
          autoplay: false,
        },
      },
      {
        breakpoint: 376,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "0px",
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
  }, [activeSlide, dataArr.length, sliderRef]);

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
      {" "}
      <Slider {...settings}>
        {dataArr.map((cardData, index) => (
          <>
            <OutpatientCardWrapper active={index === activeSlide}>
              <img src={cardData?.data?.responsiveImage} alt="section-image" />
              <ActiveOpdTextSection>
                <h3>{cardData.name}</h3>
                <p dangerouslySetInnerHTML={{
                        __html: cardData?.data?.description,
                      }}></p>
              </ActiveOpdTextSection>
            </OutpatientCardWrapper>
          </>
        ))}
      </Slider>{" "}
      <TestmonialSliderArrow>
        <TestmonialCustomArrow>
          <TestmonialSingleArrow
            onClick={handlePrevArrowClick}
            active={sliderRef.current && activeSlide > 0}
          >
            <img src={LeftArrow} alt="left-arrow" />
          </TestmonialSingleArrow>
          <TestmonialArrowDots>
            {dataArr.map((_, index) => (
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
              activeSlide < dataArr.length &&
              activeSlide !== dataArr.length - 1
            }
          >
            <img src={RightArrow} alt="right-arrow" />
          </TestMonialRightArrow>
        </TestmonialCustomArrow>
      </TestmonialSliderArrow>
    </React.Fragment>
  );
}
