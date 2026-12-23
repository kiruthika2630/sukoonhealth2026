import React, { useCallback, useRef, useState } from "react";
import {
  ArrowandDotWrapper,
  ExperienceArrowDots,
  ExperienceCustomArrow,
  ExperienceDotItem,
  ExperienceDotWrapper,
  ExperienceIndexWrapper,
  ExperienceRightImageWrapper,
  ExperienceSingleArrow,
  ExperienceSliderArrow,
  ImageContainer,
  ImageGridSection,
  RoomSuitesDotContainer,
} from "./experienceSectionStyle";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LeftArrow from "../../images/facilities/rooms&suites_leftArrow.svg";
import { TestmonialDotItem } from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";

export default function WebRoomsCarousel({ activeTab }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);
  const [indexData, setIndexData] = useState(0);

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
    autoplay: false,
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
      if (sliderRef.current && activeSlide < activeTab?.webImages?.length - 1) {
        sliderRef.current.slickNext();
      }
    } else {
      sliderRef.current.slickNext();
    }
  }, [activeSlide, activeTab?.webImages?.length, sliderRef]);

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
  React.useEffect(() => {
    setActiveSlide(0);
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(0);
    }
  }, [activeTab]);

  React.useEffect(() => {
    setIndexData(activeSlide);
  }, [activeSlide]);
  
  return (
    <ImageGridSection>
      <Slider {...settings}>
        {activeTab &&
          activeTab?.webImages?.map((image, index) => (
            <ImageContainer width={image.width} key={index}>
              <img src={image.url} height={image.height} alt={image.altText} preload="true"/>
            </ImageContainer>
          ))}
      </Slider>
      <ArrowandDotWrapper>
        <RoomSuitesDotContainer>
          <ExperienceIndexWrapper firstIndex={indexData === activeSlide}>
            {indexData === activeSlide &&
              (indexData + 1).toString().padStart(2, "0")}
          </ExperienceIndexWrapper>
          <ExperienceArrowDots>
            {activeTab?.webImages?.map((_, index) => (
              <>
                <ExperienceDotWrapper
                  key={_.title}
                  onClick={generateDotClickHandler(index)}
                >
                  <ExperienceDotItem active={activeSlide === index} />
                </ExperienceDotWrapper>
                {activeTab?.webImages?.length > 1 ? (
                  <ExperienceIndexWrapper
                    lastIndex={index === activeTab?.webImages?.length - 1}
                  >
                    {index === activeTab?.webImages?.length - 1 &&
                      activeTab?.webImages?.length.toString().padStart(2, "0")}
                  </ExperienceIndexWrapper>
                ) : null}
              </>
            ))}
          </ExperienceArrowDots>
        </RoomSuitesDotContainer>
        <ExperienceSliderArrow>
          <ExperienceCustomArrow>
            <ExperienceSingleArrow
              onClick={handlePrevArrowClick}
              active={sliderRef.current && activeSlide > 0}
            >
              <img src={LeftArrow} alt="left-arrow" preload="true"/>
            </ExperienceSingleArrow>

            <ExperienceSingleArrow
              onClick={handleNextArrowClick}
              active={
                activeSlide < activeTab?.webImages?.length &&
                activeSlide !== activeTab?.webImages?.length - 1
              }
            >
              <ExperienceRightImageWrapper src={LeftArrow} alt="right-arrow" />
            </ExperienceSingleArrow>
          </ExperienceCustomArrow>
        </ExperienceSliderArrow>
      </ArrowandDotWrapper>
    </ImageGridSection>
  );
}
