import React, { useCallback, useRef } from "react";

import AwardCard from "../facilitiesAwardCard";
import ClutchImage from "../../images/facilities/awards-health.png";
import DesignRush from "../../images/facilities/Accrediation_1.png";
import Expertise from "../../images/facilities/awards-make-india.png";
import BgImage from "../../images/facilities/awards-flower-bg.png";
import ResponsiveBg from "../../images/facilities/award-responsive-bg.png";
import LeafBg from "../../images/facilities/awards_bg_leaf.png";

import FacilitiesStyle from "./facilitiesStyle";
import FaclityPageTextCard from "../textCard";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  TestmonialArrowDots,
  TestmonialDotItem,
  TestmonialDotWrapper,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";

const cardData = [
  {
    path: ClutchImage,
    heading: "-ET Healthcare",
    label: `ET Health care award for best clinical services`,
  },
  {
    path: DesignRush,
    heading: "-NABH",
    label: "NABH Accredited Facility award",
  },
  {
    path: Expertise,
    heading: "-Make In India",
    label: "Make in Award for Best Psychiatric Hospital",
  },
];

function AwardSection({ descriptionText, title }) {
  const [textCard] = React.useState([
    {
      title: "Awards & Accreditation",
      description: descriptionText,
    },
  ]);
  const [activeSlide, setActiveSlide] = React.useState(0);
  const sliderRef = useRef(null);
  const settings = {
    ref: sliderRef,
    dots: false,
    arrows: false,
    infinite: true,
    // speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "15%",
    customPaging: function (i) {
      return <TestmonialDotItem active={i === activeSlide} />;
    },
    beforeChange: (current, next) => {
      setActiveSlide(next);
    },
    responsive: [
      {
        breakpoint: 601,
        settings: {
          slidesToShow: 1.15,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "5%",
          autoplay: false,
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
      };
    },
    [handleDotClick]
  );
  const isHyderabad = title?.toLowerCase() === "hyderabad";
  return (
    <FacilitiesStyle.AwardMainContainer>
      <FacilitiesStyle.AwardSectionWrapper>
        <MaxWidthContainer responsiveMargin="0">
          {textCard.map((textData) => (
            <FaclityPageTextCard
              key={textData.title}
              title={textData.title}
              description={textData.description}
              facilityhead
              hyperlink
            />
          ))}
          <FacilitiesStyle.AwardSectionImageWrapper>
            {cardData
              .filter(
                (card) =>
                  !(isHyderabad && card.label.toLowerCase().includes("nabh"))
              )
              .map((card) => (
                <AwardCard
                  key={card.label}
                  heading={card.heading}
                  src={card.path}
                  label={card.label}
                />
              ))}
          </FacilitiesStyle.AwardSectionImageWrapper>
          <FacilitiesStyle.AwardCardResponsive>
            <Slider {...settings}>
              {cardData
                .filter(
                  (card) =>
                    !(isHyderabad && card.label.toLowerCase().includes("nabh"))
                )
                .map((card) => (
                  <AwardCard
                    key={card.label}
                    heading={card.heading}
                    src={card.path}
                    label={card.label}
                  />
                ))}
            </Slider>
            <TestmonialArrowDots newDesign>
              {cardData
                .filter(
                  (card) =>
                    !(isHyderabad && card.label.toLowerCase().includes("nabh"))
                )
                .map((_, index) => (
                  <TestmonialDotWrapper
                    key={_.title}
                    onClick={generateDotClickHandler(index)}
                  >
                    <FacilitiesStyle.AwardsDots
                      active={activeSlide === index}
                    />
                  </TestmonialDotWrapper>
                ))}
            </TestmonialArrowDots>
          </FacilitiesStyle.AwardCardResponsive>
          <FacilitiesStyle.AwardSectionBgImage
            src={BgImage}
            alt="background image"
          />
          <FacilitiesStyle.AwardResponsiveImage
            src={ResponsiveBg}
            alt="responsive-image"
          />
          <FacilitiesStyle.AwardLeafWrapper src={LeafBg} alt="leaf-image" />{" "}
        </MaxWidthContainer>
      </FacilitiesStyle.AwardSectionWrapper>
    </FacilitiesStyle.AwardMainContainer>
  );
}

export default AwardSection;
