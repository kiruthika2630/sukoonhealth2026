import styled from "styled-components";
import {
  SliderArrowsDotsSection,
  SliderCustomArrows,
  SliderSingleArrow,
} from "../testimoialSection/testimonialSectionStyle";
import { CommonSectionWrapper } from "../facilitiesCommon/facilitiesCommonStyle";

const DelhiSpaceSectionWrapper = styled(CommonSectionWrapper)`
  margin: 5rem 7.75rem;
  border: 1px solid #edf0ee;
  background: #edf0ee;
  border-radius: 8px;
  @media (max-width: 1024px) {
    margin: 5rem;
  }
  @media (max-width: 768px) {
    margin: 5rem 0;
    padding: 0 2rem;
  }
`;
const DelhiSliderCustomArrow = styled(SliderCustomArrows)`
  width: 80%;

  @media (max-width: 1024px) {
    justify-content: center;
    margin: auto;
  }
  @media (max-width: 768px) {
    justify-content: start;
    width: 100%;
  }
`;
const DelhiCommonSpaceHeader = styled.div`
  h4 {
    font-family: "Accanthis-Regular";
    font-size: 44px;
    font-weight: 700;
    line-height: 47px;
    letter-spacing: -0.01em;
    text-align: left;
  }
  @media (max-width: 768px) {
    h4 {
      font-size: 20px;
      margin: 1rem 0;
    }
  }
`;
const DelhiCarouselWrapper = styled.div`
  width: 100%;
  margin: auto;
`;
const CommonSpaceCardWrapper = styled.div`
  display: flex;
  padding: 4rem 0 0 0;
  @media (max-width: 1024px) {
    flex-direction: column-reverse;
  }
`;
const CardTextWrapper = styled.div`
  h5 {
    font-family: "Lato-Regular";
    font-size: 32px;
    font-weight: 600;
    line-height: 20px;
    letter-spacing: 0px;
    text-align: left;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 16px;
    font-weight: 400;
    line-height: 31px;
    letter-spacing: 0.02em;
    // text-align: left;
    width: 85%;
    text-align: justify;
    text-justify: distribute;
    text-align-last: left;
    word-spacing: -1px;
  }
  @media (max-width: 768px) {
    h5 {
      font-size: 16px;
      margin: 1rem 0;
    }
    p {
      width: 100%;
      font-size: 12px;
      margin: 0.5rem 0;
      line-height: 23px;
    }
  }
`;
const ArrowMainWrapper = styled(SliderArrowsDotsSection)`
  left: 0;
  margin-top: -2.5rem;
  @media (max-width: 768px) {
    margin: 0;
    padding: 1.5rem 0;
  }
`;
const CommonSpaceSliderArrow = styled(SliderSingleArrow)`
  border: 1px solid #d0d0d0;
  background-color: #fff;
`;
const CommonImageCard = styled.div`
  @media (max-width: 1024px) {
    img {
      width: 100%;
    }
  }
  @media (max-width: 768px) {
    img {
      max-width: 296px;
    }
  }
`;
export {
  ArrowMainWrapper,
  CardTextWrapper,
  CommonImageCard,
  CommonSpaceCardWrapper,
  CommonSpaceSliderArrow,
  DelhiCarouselWrapper,
  DelhiCommonSpaceHeader,
  DelhiSpaceSectionWrapper,
  DelhiSliderCustomArrow,
};
