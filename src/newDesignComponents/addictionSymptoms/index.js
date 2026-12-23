import React, { useRef, useCallback } from "react";
import {
  AdddictionTitleWrapper,
  AddictionSymptomsStyle,
  BottomSubtitleBox,
  TwoSymptomsCardsRow,
} from "./addictionSymptomsStyle";
import { CarouselCard } from "./carouselCard";
import {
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
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";
import MidResponsiveLeftArrow from "../../images/ourTestimonial/testimonial_resp_left_arrow_1199.svg";
import MidResponsiveRightArrow from "../../images/ourTestimonial/testimonial_resp_right_arrow_1199.svg";
import Title from "../title";
import { MaxWidthContainer } from "../bookAppoinment/style";
export const AddictionSymptoms = ({
  locationProp,
  treatmentArray,
  disorderPage,
  title,
  mainTitle,
  mainSubTitle,
  mainSubTitleBottom,
}) => {
  const [activeSlide, setActiveSlide] = React.useState(0);
  const sliderRef = useRef(null);
  const settings = {
    ref: sliderRef,
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2.35,
    slidesToScroll: 1,
    centerMode: false,
    autoplay: false,
    autoplaySpeed: 3000,
    variableWidth: true,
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
          slidesToShow: 2.35,
          slidesToScroll: 1,
          centerMode: false,
          autoplay: false,
          autoplaySpeed: 3000,
          variableWidth: true,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2.35,
          slidesToScroll: 1,
          centerMode: false,
          autoplay: false,
          autoplaySpeed: 3000,
          variableWidth: true,
        },
      },
      {
        breakpoint: 769,
        settings: {
          slidesToShow: 2.35,
          slidesToScroll: 1,
          centerMode: false,
          autoplay: false,
          autoplaySpeed: 3000,
          variableWidth: true,
        },
      },
      {
        breakpoint: 400,
        settings: {
          slidesToShow: 1.12,
          slidesToScroll: 1,
          centerMode: false,
          autoplay: false,
          autoplaySpeed: 3000,
          variableWidth: true,
        },
      },
    ],
  };
  const handlePrevArrowClick = useCallback(() => {
    sliderRef.current.slickPrev();
  }, [activeSlide, sliderRef]);

  const handleNextArrowClick = useCallback(() => {
    sliderRef.current.slickNext();
  }, [activeSlide, treatmentArray.length, sliderRef]);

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

  const itemCount = treatmentArray?.length ?? 0;
  const isExactlyTwoItems = itemCount === 2;
  const showCarouselNavigation = !isExactlyTwoItems && itemCount > 0;

  return (
    <AddictionSymptomsStyle>
      <MaxWidthContainer>
        <AdddictionTitleWrapper>
          {mainTitle && mainSubTitle && (
            <>
              <Title title={mainTitle} subTitle={mainSubTitle} />
            </>
          )}{" "}
          <Title title={title} />
        </AdddictionTitleWrapper>
      </MaxWidthContainer>
      {isExactlyTwoItems ? (
        <TwoSymptomsCardsRow disorderPage={disorderPage}>
          {treatmentArray.map((item, index) => (
            <CarouselCard
              key={item?.title ?? index}
              cardData={item}
              stretchEqualRow
            />
          ))}
        </TwoSymptomsCardsRow>
      ) : (
        <ReactSlickContainer disorderPage={disorderPage}>
          <Slider {...settings}>
            {treatmentArray.map((item, index) => (
              <CarouselCard
                key={item?.title ?? index}
                cardData={item}
                active={index === activeSlide}
              />
            ))}
          </Slider>
        </ReactSlickContainer>
      )}
      {showCarouselNavigation ? (
        <TestmonialSliderArrow
          locationProp={locationProp}
          disorderPage={disorderPage}
        >
          <TestmonialCustomArrow>
            <TestmonialSingleArrow
              onClick={handlePrevArrowClick}
              active={sliderRef.current && activeSlide > 0}
              disorderPage={disorderPage}
            >
              <WebArrow
                src={LeftArrow}
                alt="left-arrow"
                disorderPage={disorderPage}
              />
              <ResponsiveArrow src={MidResponsiveLeftArrow} alt="left-arrow" />
            </TestmonialSingleArrow>
            <TestmonialArrowDots disorderPage={disorderPage}>
              {treatmentArray
                .slice(
                  0,
                  treatmentArray.length > 15
                    ? treatmentArray.length - 3
                    : treatmentArray.length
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
                activeSlide < treatmentArray.length &&
                activeSlide !== treatmentArray.length - 1
              }
              disorderPage={disorderPage}
            >
              <WebArrow
                src={RightArrow}
                alt="right-arrow"
                disorderPage={disorderPage}
              />
              <ResponsiveArrow src={MidResponsiveRightArrow} alt="right-arrow" />
            </TestMonialRightArrow>
          </TestmonialCustomArrow>
        </TestmonialSliderArrow>
      ) : null}
      {mainSubTitleBottom && (
        <MaxWidthContainer>
          <BottomSubtitleBox>
            <div>
              <p dangerouslySetInnerHTML={{ __html: mainSubTitleBottom }} />
            </div>
          </BottomSubtitleBox>
        </MaxWidthContainer>
      )}
    </AddictionSymptomsStyle>
  );
};
