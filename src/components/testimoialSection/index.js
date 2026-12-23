import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import DoctorCardComponent from "../doctorCard";

import {
  SliderArrowsDotsSection,
  SliderCustomArrows,
  SliderSingleArrow,
  TesitimonialInnerSectionWrapper,
  TesitimonialSectionWrapper,
  DotWrapper,
  DotItem,
  TesitimonialCarouselSectionWrapper,
  TestimonialHeader,
  TestimonialSubHeader,
  TesitimonialContainer,
  SubClickArrow,
  // SliderDivWrapper,
  // SliderContainer,
} from "./testimonialSectionStyle";
import TestimonialCard from "../testimonialCard";
import { DashedCircleDiv } from "../whatWeDoSection/whatWeDoSectionStyle";

const testmonialsArr = [
  {
    para: "One of the top facilities for mental health therapy is Sukoon Health. Truly amazing Very contemporary and highly recommended doctors and staff. Nice institution with excellent care and individualised support. Well cleaned and spacious rooms. 24* doctors connect . . I heartily urge anyone in need of quality care to visit this facility. Wonderful doctors, psychologists, therapists, and support workers in a great facility!",
    span: "Narender Chauhan ",
  },
  {
    para: "Sukoon is, by far, one of the best mental health clinic in the whole of Delhi NCR. The professionals are highly qualified and deeply understanding. Their warm and comforting nature helps not only to open up about our traumas, but also makes us feel safe and come to terms with our inner self. If you or your loved ones are going through any mental or emotional issues, I would highly recommend this place.",
    span: "Gagandeep ",
  },
  {
    para: `One of the best psychiatric hospital in Delhi Ncr
    Mental health care is important for all of us and this hospital provides full care of its patients.`,
    span: "Ajr Khan",
  },
  {
    para: "The entire clinical staff and team were extremely helpful throughout my daughter's treatment. I was relieved that they have a female only floor. I can't believe the recovery my daughter has made in a span of 3 weeks. Thank you team sukoon! God bless",
    span: "Sikander Ray",
  },
  {
    para: "Truly amazing. Very contemporary and highly recommended doctors and staff. You'll be fine. Just give Sukoon a call. The mind can be treated, and why not get the best treatment available.",
    span: "SD",
  },
  {
    para: "This was the best decision to take my sister to Sukoon Hospital. The staff is well-groomed. And, I will never forget it. You guys cared, all the nurses were wonderful, the whole staff, everyone was so good",
    span: "Nikita Parekh",
  },
  {
    para: `I had the most comfortable and a great stay at Sukoon. My therapy sessions and interaction with the psychiatrist was really insightful. I am proud that I chose Sukoon.
    Thank you Sukoon team!!!`,
    span: "Delowar hossain",
  },
  {
    para: `SUKOON"  A word which describes itself trust, relax, relief , piece, satisfaction with care.
    It's a great experience with SUKOON & it's team's dedication, hardworking & Care for patients.
    One place which has the sure & complete solution for metaphysical related issues in every way.
    I highly recommend if any one have any need counseling, & psychological  treatment or guidance must visit once.
    Regards, Dr. Anirudh  saini`,
    span: "Dr. Anirudh Saini",
  },
  {
    para: "A millennial friendly space that perceives and deals with  mental health in a progressive and organic way! They are available 24*7, have the best doctors and cases are not made to feel like patients. Personally i have seen a dear friend respond to their treatment which seemed nothing less than magic.",
    span: "Shruti Nagar",
  },
  {
    para: "Nice facility with a great care and personalised assistance. Well cleaned and spacious rooms. 24* 7 doctors connect . Thank you for the great service.",
    span: "Gaurav Yadav ",
  },
];
export default function TestimonialsSection(props) {
  const { noTitle, noDotted, forDoctors, doctorsList } = props;

  const [responsive] = React.useState({
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 2500 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 2500, min: 1163 },
      items: 2,
      slidesToSlide: 2,
      partialVisibilityGutter: 140,
    },
    tablet: {
      breakpoint: { max: 1163, min: 464 },
      items: 1,
      slidesToSlide: 2,
      partialVisibilityGutter: 140,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
      slidesToSlide: 1,
      centerMode: true,
      centerSlidePercentage: 100,
      partialVisibilityGutter: 30,
    },
  });

  const BackBtn = ({ rest }) => {
    return (
      <SliderSingleArrow
        initialCount={rest.carouselState.currentSlide === 0 ? true : false}
      >
        <svg
          width="30"
          height="16"
          viewBox="0 0 11 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 1L2 8.34426L10 15"
            stroke={
              rest.carouselState.currentSlide === 0 ? "#00000054" : "black"
            }
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </SliderSingleArrow>
    );
  };

  const NextBtn = ({ rest }) => {
    return (
      <SliderSingleArrow
        initialCount={
          rest.carouselState.totalItems ===
          rest.carouselState.currentSlide + rest.carouselState.slidesToShow
            ? true
            : false
        }
      >
        <svg
          width="30"
          height="16"
          viewBox="0 0 11 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 1L9 8.34426L1 15"
            stroke={
              rest.carouselState.totalItems ===
              rest.carouselState.currentSlide + rest.carouselState.slidesToShow
                ? "#00000054"
                : "black"
            }
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </SliderSingleArrow>
    );
  };
  const ButtonGroup = ({ next, previous, ...rest }) => {
    return (
      <SliderArrowsDotsSection>
        <SliderCustomArrows>
          <SubClickArrow onClick={() => previous()}>
            <BackBtn rest={rest} />
          </SubClickArrow>
          <SubClickArrow onClick={() => next()}>
            <NextBtn rest={rest} />
          </SubClickArrow>
        </SliderCustomArrows>
      </SliderArrowsDotsSection>
    );
  };

  const CustomDot = ({ onClick, ...rest }) => {
    const { active } = rest;
    return (
      <DotWrapper onClick={() => onClick()}>
        <DotItem active={active ? true : false} />
      </DotWrapper>
    );
  };

  const TestimonialsContainer = () => {
    return (
      <TesitimonialCarouselSectionWrapper>
        <Carousel
          swipeable={false}
          draggable={false}
          arrows={false}
          responsive={responsive}
          partialVisible
          // showDots
          renderDotsOutside
          renderButtonGroupOutside
          customDot={<CustomDot />}
          keyBoardControl
          customButtonGroup={<ButtonGroup />}
          // autoPlay={forDoctors ? true : false}
          autoPlaySpeed={2000}
          // infinite={forDoctors ? true : false}
        >
          {forDoctors
            ? doctorsList.map((doctor) => (
                <DoctorCardComponent
                  doctor={doctor}
                  key={doctor.name}
                  widthChange
                />
              ))
            : testmonialsArr.map((item) => (
                <TestimonialCard
                  paragraph={item.para}
                  hint={item.span}
                  key={item.para}
                />
              ))}
        </Carousel>
      </TesitimonialCarouselSectionWrapper>
    );
  };
  return (
    <TesitimonialContainer>
      <TesitimonialSectionWrapper forDoctors={forDoctors}>
        {!noTitle && <TestimonialHeader>Our Testimonials</TestimonialHeader>}
        <TesitimonialInnerSectionWrapper>
          {!noTitle && (
            <TestimonialSubHeader>What they say about us</TestimonialSubHeader>
          )}
          <TestimonialsContainer />
        </TesitimonialInnerSectionWrapper>
      </TesitimonialSectionWrapper>
      {!noDotted && <DashedCircleDiv />}
    </TesitimonialContainer>
  );
}
