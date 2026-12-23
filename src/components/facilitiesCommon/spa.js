import React, { useCallback, useRef, useState } from "react";
import { SpaArray, ChhatarpurSpaArray } from "./arrayCommonData";
import {
  CommonSectionWrapper,
  SpaContentSubWrapper,
  SpaContentWrapper,
  SpaMainWrapper,
  SpaResponsiveWrapper,
  SpaSliderArrow,
  SpaSubContentWrapper,
} from "./facilitiesCommonStyle";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  TestmonialArrowDots,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialDotWrapper,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";
export default function SpaComponent({ arrFor }) {
  const [spaArr] = React.useState(
    arrFor === "Chhatarpur" ? ChhatarpurSpaArray : SpaArray
  );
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
      setActiveSlide(Math.round(next));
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
          infinite: false,
        },
      },
    ],
  };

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
        setActiveSlide(index);
      };
    },
    [handleDotClick]
  );

  return (
    <MaxWidthContainer>
      <CommonSectionWrapper
        margin
        width="100%"
        padding="0rem 0rem 1rem"
        delhiPadding
      >
        <SpaMainWrapper>
          <h5>Spa</h5>
          <p>
            {arrFor === "Chhatarpur" ? "Enjoy a complimentary massage every week from our licensed in-house massage therapists in our relaxing spa, which overlooks a private terrace garden" : "Enjoy a complimentary massage every week from our licensed in-house massage therapists in our relaxing spa which overlooks a private terrace garden"}
          </p>
        </SpaMainWrapper>
        <SpaContentWrapper>
          {spaArr.length > 0 &&
            spaArr.map((spaData, index) => (
              <SpaContentSubWrapper key={spaData.header} index={index}>
                <img src={spaData.images} alt="spa" preload="true" />
                <SpaSubContentWrapper index={index}>
                  <h5>{spaData.header} </h5>
                  <p>{spaData.subHeader}</p>
                </SpaSubContentWrapper>
              </SpaContentSubWrapper>
            ))}
        </SpaContentWrapper>
        <SpaResponsiveWrapper>
          <Slider {...settings}>
            {spaArr.length > 0 &&
              spaArr.map((spaData, index) => (
                <SpaContentSubWrapper
                  key={spaData.header}
                  index={index}
                  active={activeSlide === index}
                >
                  <img src={spaData.responsiveImage} alt="spa" preload="true" />
                  <SpaSubContentWrapper index={index}>
                    <h5>{spaData.header} </h5>
                    <p>{spaData.subHeader}</p>
                  </SpaSubContentWrapper>
                </SpaContentSubWrapper>
              ))}
          </Slider>
          <SpaSliderArrow>
            <TestmonialCustomArrow>
              <TestmonialArrowDots>
                {spaArr.map((_, index) => (
                  <TestmonialDotWrapper
                    key={_.title}
                    onClick={generateDotClickHandler(index)}
                  >
                    <TestmonialDotItem active={activeSlide === index} />
                  </TestmonialDotWrapper>
                ))}
              </TestmonialArrowDots>
            </TestmonialCustomArrow>
          </SpaSliderArrow>
        </SpaResponsiveWrapper>
      </CommonSectionWrapper>
    </MaxWidthContainer>
  );
}
