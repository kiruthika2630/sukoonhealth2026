// eslint-disable-next-line no-unused-vars
import React, { useCallback, useRef, useState } from "react";
import {
  ResidentArrowDots,
  ResidentLoungesWrapper,
  ResidentMainWrapper,
  ResidentSliderArrow,
} from "./residentLoungesStyle";
import ResidentCard from "./residentCard";
import {
  ResidentLoungesArray,
  bengaluruResidentLoungesArray,
} from "../facilitiesCommon/arrayCommonData";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";
import {
  TestMonialRightArrow,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialDotWrapper,
  TestmonialSingleArrow,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";

export default function ResidentLoungesComponent({
  title,
  takeTourHref,
  bookAppointmentHref,
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);
  const loungesArrayData =
    title === "Bengaluru" ? bengaluruResidentLoungesArray.map(item => { const descriptions = {"Nursing Station": "When needed, residents can reach a dedicated nursing station in their wing, staffed 24/7, with medication support, nurse calls and emergency equipment nearby.", "Fitness Studio": "Structured movement is an important part of recovery. Residents have access to a fully equipped fitness studio with physiotherapists and yoga therapists.", "Terrace Garden": "Some meaningful recovery conversations happen outdoors. Our secured, staffed terrace garden gives residents fresh air, natural light, quiet time, or family walks.", "Dining": "Nutrition is an integral part of psychiatric treatment in Bangalore. Here, a clinical nutritionist creates personalised meal plans that support recovery"}; return Object.prototype.hasOwnProperty.call(descriptions, item.title) ? {...item, description: descriptions[item.title]} : item; }) : title === "Hyderabad"
      ? bengaluruResidentLoungesArray.map(item => { const descriptions = {"Fitness Studio": "Staying active can support how you feel each day. Our fitness studio offers guided sessions with physiotherapists and yoga therapists, tailored to you.", "Terrace Garden": "Sometimes, a little space and fresh air can help. Our secure terrace garden gives residents a calm, open space to breathe and find peace", "Dining": "Good food can make difficult days a little easier. Our clinical nutritionist creates personalised meal plans with fresh, nutritious Indian and continental meals.", "Nursing Station": "You’re never far from support. Dedicated nursing stations on every wing are staffed 24/7, with trained teams ready to respond when you need them."}; return Object.prototype.hasOwnProperty.call(descriptions, item.title) ? {...item, description: descriptions[item.title]} : item; })
      : title === "Gurgaon" ? ResidentLoungesArray.map(item => {
          const descriptions = {"Fitness Studio": "Movement is a necessary part of recovery. Our fitness studio offers guided workouts with physiotherapists or yoga therapists, supporting both body and mind.", "Terrace Garden": "Sometimes, a little space and fresh air can help. Our secure terrace garden offers residents a calm place to pause, breathe, and unwind.", "Dining": "Good food can make difficult days a little easier. Our clinical nutritionist creates personalised meal plans with fresh, nutritious Indian and continental meals.", "Nursing Station": "Help is never more than a short walk away. Dedicated, trained nursing stations on every wing are staffed 24/7 and ready to respond when you need them."};
          return Object.prototype.hasOwnProperty.call(descriptions, item.title) ? { ...item, description: descriptions[item.title] } : item;
        }) : ResidentLoungesArray;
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
        breakpoint: 801,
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
    sliderRef.current.slickPrev();
  }, [activeSlide, sliderRef]);

  const handleNextArrowClick = useCallback(() => {
    sliderRef.current.slickNext();
  }, [activeSlide, loungesArrayData.length, sliderRef]);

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
    <ResidentMainWrapper>
      <ResidentLoungesWrapper>
        <MaxWidthContainer>
          {["Bengaluru", "Hyderabad"].includes(title) && <h2 style={{margin:"0 20px 24px", paddingBottom:"12px", color:"#272727", fontFamily:"Lucida-Bold", fontWeight:700, fontSize:"clamp(24px, 3.3vw, 50px)", lineHeight:1.2}}>Common Spaces</h2>}
          <Slider {...settings}>
            {loungesArrayData.map((item, index) => (
              <ResidentCard
                key={index}
                residentImage={item.residentImage}
                title={item.title}
                headingTag={title === "Bengaluru" ? "h3" : "h4"}
                description={item.description}
                responsiveImage={item.responsiveImage}
                imgAltText={item.imgAltText}
                takeTourHref={takeTourHref}
                bookAppointmentHref={bookAppointmentHref}
              />
            ))}
          </Slider>{" "}
          <ResidentSliderArrow>
            <TestmonialCustomArrow>
              <TestmonialSingleArrow
                right="0px"
                onClick={handlePrevArrowClick}
                active={sliderRef.current && activeSlide > 0}
              >
                <img src={LeftArrow} alt="left-arrow" />
              </TestmonialSingleArrow>
              <ResidentArrowDots>
                {loungesArrayData.map((_, index) => (
                  <TestmonialDotWrapper
                    key={_.title}
                    onClick={generateDotClickHandler(index)}
                  >
                    <TestmonialDotItem active={activeSlide === index} />
                  </TestmonialDotWrapper>
                ))}
              </ResidentArrowDots>
              <TestMonialRightArrow
                onClick={handleNextArrowClick}
                active={
                  activeSlide < loungesArrayData.length &&
                  activeSlide !== loungesArrayData.length - 1
                }
              >
                <img src={RightArrow} alt="right-arrow" />
              </TestMonialRightArrow>
            </TestmonialCustomArrow>
          </ResidentSliderArrow>{" "}
        </MaxWidthContainer>
      </ResidentLoungesWrapper>
    </ResidentMainWrapper>
  );
}
