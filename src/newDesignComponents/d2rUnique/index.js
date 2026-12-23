import React, { useCallback, useRef, useState } from "react";
import {
  CarouselContainer,
  D2RCardMainContainer,
  D2RCardWrapper,
  D2RDotsWrapper,
  D2RImageTitle,
  D2RImageWrapper,
  D2RResponsiveWrapper,
  D2RSliderArrow,
  D2RSubHeaderWrapper,
  D2RTitleCardWrapper,
} from "./d2rUniqueStyle";
import Title from "../title";
import { AlcoholD2RData, DrugD2RData, SchizophreniaA2RData } from "./d2rUniqueData";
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
} from "../ourTestimonials/ourTestimonialStyle";
import ResponsiveD2R from "./responsiveD2R";
import { MaxWidthContainer } from "../bookAppoinment/style";

export default function D2RUnique({ disorderPage, parentSlug, title, uniquesData }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);

  // Use dynamic data if provided, otherwise fallback to static data
  const orderPageMap = {
    "alcohol-deaddiction-centre-in-india": AlcoholD2RData,
    "drug-deaddiction-treatment-in-india": DrugD2RData,
    "schizophrenia-treatment-in-india": SchizophreniaA2RData,
  };
  const D2RUniqueArray = (uniquesData && uniquesData.length > 0) 
    ? uniquesData 
    : (orderPageMap[parentSlug] || []);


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
      if (sliderRef.current && activeSlide < D2RUniqueArray.length - 1) {
        sliderRef.current.slickNext();
      }
    } else {
      sliderRef.current.slickNext();
    }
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
      <MaxWidthContainer>
        <D2RTitleCardWrapper>
          <Title
            headerColor="#272727"
            title={title}
            // subTitle="Our D2R+ model combines medical expertise with compassionate care to provide a comprehensive approach to alcohol addiction recovery."
            disorderPage={disorderPage}
          />
        </D2RTitleCardWrapper>
      </MaxWidthContainer>
      <D2RCardMainContainer>
        <MaxWidthContainer>
          <D2RCardWrapper>
            {D2RUniqueArray.map((item, index) => (
              <React.Fragment key={index}>
                {index === activeSlide && (
                  <D2RSubHeaderWrapper>
                    <img src={item.icon} alt={item.altText} />
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                  </D2RSubHeaderWrapper>
                )}
              </React.Fragment>
            ))}
            <CarouselContainer>
              <Slider {...settings}>
                {D2RUniqueArray.map((item, index) => (
                  <D2RImageWrapper
                    key={index}
                    active={index === activeSlide}
                  >
                    <img
                      src={item.image}
                      alt={item.altText}
                      preload="true"
                    />
                    {index === activeSlide && (
                      <D2RImageTitle>
                        <p>{item.title}</p>
                      </D2RImageTitle>
                    )}
                  </D2RImageWrapper>
                ))}
              </Slider>{" "}
              <D2RSliderArrow>
                <TestmonialCustomArrow>
                  <TestmonialSingleArrow
                    onClick={handlePrevArrowClick}
                    active={sliderRef.current && activeSlide > 0}
                  >
                    <img src={LeftArrow} alt="left-arrow" preload="true" />
                  </TestmonialSingleArrow>
                  <D2RDotsWrapper>
                    {D2RUniqueArray.map((_, index) => (
                      <TestmonialDotWrapper
                        key={_.title}
                        onClick={generateDotClickHandler(index)}
                      >
                        <TestmonialDotItem active={activeSlide === index} />
                      </TestmonialDotWrapper>
                    ))}
                  </D2RDotsWrapper>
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
              </D2RSliderArrow>
            </CarouselContainer>
          </D2RCardWrapper>
        </MaxWidthContainer>
      </D2RCardMainContainer>
      <D2RResponsiveWrapper>
        <ResponsiveD2R D2RUniqueArray={D2RUniqueArray}/>
      </D2RResponsiveWrapper>
    </React.Fragment>
  );
}
