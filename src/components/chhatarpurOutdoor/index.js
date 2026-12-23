import React, { useCallback, useRef, useState } from "react";
import {
  CarouselContainer,
  ChhatarpurDotsWrapper,
  OutDoorCardMainContainer,
  OutDoorCardWrapper,
  OutDoorImageTitle,
  OutDoorImageWrapper,
  OutDoorSliderArrow,
  OutDoorSubHeaderWrapper,
  OutDoorTitleCardWrapper,
  OutdoorResponsiveWrapper,
} from "./chhatarpurOutdoorStyle";
import Title from "../../newDesignComponents/title";
import { chhatarpurOutdoorUpdatedArray } from "../facilitiesCommon/arrayCommonData";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";
import {
  TestmonialSingleArrow,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialDotWrapper,
  TestMonialRightArrow,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";
import ResponsiveOutDoor from "./responsiveOutDoor";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";

export default function ChhatarpurOutDoor() {
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);

  const settings = {
    ref: sliderRef,
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2.25,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: "25%",
    variableWidth: true,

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
          slidesToShow: 1.12,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0%",
          autoplay: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1.2,
          centerMode: true,
          centerPadding: "7%",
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
      if (sliderRef.current && activeSlide < chhatarpurOutdoorUpdatedArray.length - 1) {
        sliderRef.current.slickNext();
      }
    } else {
      sliderRef.current.slickNext();
    }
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
      <MaxWidthContainer>
        <OutDoorTitleCardWrapper>
          <Title
            headerColor="#272727"
            title="Outdoor Spaces"
            subTitle="A rehab centre that feels open, not confined. These outdoor spaces offer calm surroundings where nature supports reflection, grounding, and emotional wellbeing."
          />
        </OutDoorTitleCardWrapper>
      </MaxWidthContainer>
      <OutDoorCardMainContainer>
        <MaxWidthContainer>
          <OutDoorCardWrapper>
            {chhatarpurOutdoorUpdatedArray.map((odData, index) => (
              <>
                {index === activeSlide && (
                  <OutDoorSubHeaderWrapper>
                    <h5>{odData.title}</h5>
                    <p>{odData.description}</p>
                  </OutDoorSubHeaderWrapper>
                )}
              </>
            ))}
            <CarouselContainer>
              <Slider {...settings}>
                {chhatarpurOutdoorUpdatedArray.map((odData, index) => (
                  <OutDoorImageWrapper
                    key={index}
                    active={index === activeSlide}
                  >
                    <img
                      src={odData.image}
                      alt={odData.altText}
                      preload="true"
                    />
                    {index === activeSlide && (
                      <OutDoorImageTitle>
                        <p>{odData.title}</p>
                      </OutDoorImageTitle>
                    )}
                  </OutDoorImageWrapper>
                ))}
              </Slider>{" "}
              <OutDoorSliderArrow>
                <TestmonialCustomArrow>
                  <TestmonialSingleArrow
                    onClick={handlePrevArrowClick}
                    active={sliderRef.current && activeSlide > 0}
                  >
                    <img src={LeftArrow} alt="left-arrow" preload="true" />
                  </TestmonialSingleArrow>
                  <ChhatarpurDotsWrapper>
                    {chhatarpurOutdoorUpdatedArray.map((_, index) => (
                      <TestmonialDotWrapper
                        key={_.title}
                        onClick={generateDotClickHandler(index)}
                      >
                        <TestmonialDotItem active={activeSlide === index} />
                      </TestmonialDotWrapper>
                    ))}
                  </ChhatarpurDotsWrapper>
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
              </OutDoorSliderArrow>
            </CarouselContainer>
          </OutDoorCardWrapper>
        </MaxWidthContainer>
      </OutDoorCardMainContainer>
      <OutdoorResponsiveWrapper>
        <ResponsiveOutDoor />
      </OutdoorResponsiveWrapper>
    </React.Fragment>
  );
}
