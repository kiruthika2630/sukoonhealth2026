import styled from "styled-components";
import variables from "../../styles/variables";
import {
  FlexAlignCenterContainer,
  DefaultParagraphText,
} from "../../styles/commonStyle";
import { TextCardWrapper } from "../textCard/textCardStyle";
import { TestmonialDotItem } from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";

const { colors } = variables;

const FacilitiesDimensions = styled.div``;

const FacilitiesContainer = styled(FacilitiesDimensions)`
  margin: ${(props) => (props.propsMargin ? "0 auto" : "2rem auto")};
  position: relative;
  > img {
    width: 100%;
  }

  @media (max-width: 1150px) {
    width: 100%;
    background: ${(props) =>
      props.bg
        ? `
    linear-gradient(
      rgba(0, 0, 0, 0.43) 100%,
      rgba(0, 0, 0, 0) 100%
    ),url(${props.bg}) no-repeat
    `
        : ""};
  }
  @media (max-width: 1024px) {
    margin: ${(props) => (props.propsMargin ? "0 auto" : "1rem auto")};
  }
`;

const FacilitiesWrapper = styled(FlexAlignCenterContainer)`
  border-radius: 0px;
  position: absolute;
  top: 0;
  ${(props) => (props.isEven ? "left:0;" : "left:0;")}
  width: -webkit-fill-available;
  background: linear-gradient(rgba(0, 0, 0, 0.43) 100%, rgba(0, 0, 0, 0) 100%);
  padding: 3.4rem 4rem;
  backdrop-filter: blur(5px);
  bottom: 3px;
  @media screen and (max-width: 1199px) {
    padding: 1.625rem 2.5rem 2.5rem 2.5rem;
  }
  @media (max-width: 1150px) {
    width: auto;
    position: static;
    height: -webkit-fill-available;
    background: transparent;
  }
  @media (max-width: 768px) {
    padding: 1.25rem 0 1.875rem;
  }
`;
const FacilitiesImage = styled.img`
  @media (max-width: 1150px) {
    display: none;
  }
`;

const FacilitiesTitle = styled.h1`
  margin-bottom: 0.75rem;
  margin-top: 0px;
  font-family: ${(props) =>
    props.isService ? "Lucida-Bold" : "Accanthis-Regular"};
  font-weight: ${(props) => (props.isService ? 700 : 700)};
  font-size: ${(props) => (props.isService ? "36px" : "35px")};
  line-height: ${(props) => (props.isService ? "44px" : "47px")};
  letter-spacing: ${(props) => (props.isService ? "0em" : "0.05em")};
  text-align: left;
  color: ${(props) => (props.isService ? "#272727" : colors.light)};
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: ${(props) => (props.isService ? "32px" : "30px")};
    line-height: ${(props) => (props.isService ? "44px" : "40px")};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: ${(props) => (props.isService ? "32px" : "30px")};
    line-height: ${(props) => (props.isService ? "44px" : "40px")};
  }
  @media (max-width: 768px) {
    font-size: ${(props) => (props.isService ? "24px" : "20px")};
    line-height: ${(props) => (props.isService ? "32px" : "21px")};
  }
`;
const SubTitleCommonStyle = styled.span`
  font-family: Accanthis-Regular;
  font-style: normal;
  line-height: 47px;
  letter-spacing: -0.01em;
  text-align: left;
  color: ${colors.light};

  @media (max-width: 768px) {
    font-size: 20px !important;
    line-height: 21px;
  }
`;

const FacilitiesSubTitle = styled(SubTitleCommonStyle)`
  font-size: 34px;
  font-weight: 300;
  font-family: Lato !important;
`;

const FacilitiesSpan = styled.p`
  margin: 0;
  font-family: Accanthis-AdfRegular !important;
  color: ${colors.light};
  line-height: 47px;
  letter-spacing: -0.01em;
  font-size: 32px;
  font-weight: 400;

  @media (max-width: 768px) {
    font-size: 20px;
    line-height: 21px;
    margin-top: 0.5rem;
  }
`;

const FacilitiesDescription = styled.p`
  font-family: Lato-Regular;
  font-size: 16px;
  line-height: 31px;
  letter-spacing: 0.02em;
  // text-align: left;
  text-align: justify;
  text-justify: distribute;
  text-align-last: left;
  word-spacing: -1px;
  color: ${colors.light};
  margin-bottom: 5px;
  @media (max-width: 768px) {
    font-size: 14px;
    line-height: 24px;
  }
`;
const FacilitiesTextWrapper = styled.div`
  width: 100%;
  margin: 0 auto;
  max-width: ${(props) => (props.isService ? "max-content" : "1440px")};
  @media (max-width: 850px) {
    width: 90%;
  }
  @media (max-width: 768px) {
    width: ${(props) => (props.isService ? "100%" : "90%")};
  }
`;
const AwardSectionBgImage = styled.img`
  position: absolute;
  left: 0;
  top: 0;
  @media (max-width: 768px) {
    display: none;
  }
`;

const AwardSectionImageWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 2rem;
  margin-top: 0;
  @media (max-width: 1250px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 1rem 0 0;
    grid-template-columns: repeat(3, 1fr);
    overflow-x: scroll;
  }
  @media (max-width: 992px) and (min-width: 600px) {
    margin: 1rem 0 0;
    grid-template-columns: repeat(3, 1fr);
    overflow-x: scroll;
  }
  @media (max-width: 600px) {
    display: none;
    grid-gap: 0;
    margin-top: 0;
  }
  @media (max-width: 600px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

const ParagraphText = styled(DefaultParagraphText)`
  line-height: 195.3%;
  letter-spacing: 0.02em;
  color: #2d2d2d;
`;

const AwardSectionWrapper = styled.div`
  padding: 3rem 5rem 1rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 4rem 3rem 1rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 4rem 3rem 1rem;
  }
  @media (max-width: 768px) {
    justify-content: center;
    display: flex;
    flex-direction: column;
    padding: 1.5rem 1rem;
    margin: 0;
  }
`;
const AwardParagraph = styled(TextCardWrapper)`
  width: 50%;
  @media (max-width: 1024px) {
    width: 90%;
  }
`;
const AwardResponsiveImage = styled.img`
  display: none;
  @media (max-width: 600px) {
    display: block;
    position: absolute;
    right: 0;
    top: 0;
  }
`;
const SliderResponsiveWrapper = styled.div`
  display: none;
  @media (max-width: 600px) {
    display: block;
  }
`;
const SliderWebWrapper = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;
const AwardLeafWrapper = styled.img`
  position: absolute;
  top: 30px;
  right: 20px;
  @media (max-width: 600px) {
    display: none;
  }
`;
const AwardCardResponsive = styled.div`
  display: none;
  @media (max-width: 600px) {
    display: block;
    .slick-slide {
      margin: 0 !important;
      // width: auto !important;
    }
  }
`;
const AwardsDots = styled(TestmonialDotItem)`
  @media (max-width: 600px) {
    width: ${(props) => (props.active ? "10px" : "8px")};
    height: ${(props) => (props.active ? "10px" : "8px")};
    margin: 1.75px 0 0;
  }
`;
const AwardMainContainer = styled.section`
  background: #f0f7f4;
  position: relative;
`;
const InternationalHeader = styled.h1`
  font-family: "Lato-Bold";
  font-size: 36px;
  font-weight: 700;
  line-height: 44px;
  color: #fff;
  margin: 0.5rem 0;
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 32px;
    line-height: 42px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 32px;
    line-height: 42px;
  }
  @media (max-width: 768px) {
    font-size: 24px;
    line-height: 32px;
  }
`;
const InternationalSpanText = styled.p`
  font-family: "Lato-Regular";
  font-size: 24px;
  font-weight: 400;
  line-height: 36px;
  color: #fff;
  margin: 0 0 0.5rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 22px;
    line-height: 32px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 22px;
    line-height: 32px;
  }
  @media (max-width: 768px) {
    font-size: 18px;
    line-height: 28px;
  }
`;
const InternationalParagraph = styled.p`
  font-family: "Lato-Regular";
  font-size: ${(props) => (props.facilitiesCard ? "18px" : "24px")};
  font-weight: 400;
  line-height: 28px;
  color: #fff;
  margin: 0 0 1rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 16px;
    line-height: 24px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 16px;
    line-height: 24px;
  }
  @media (max-width: 768px) {
    font-size: 14px;
    line-height: 22px;
  }
`;
const FacilitiesStyle = {
  FacilitiesContainer,
  FacilitiesSubTitle,
  FacilitiesWrapper,
  FacilitiesTitle,
  FacilitiesDescription,
  FacilitiesTextWrapper,
  FacilitiesImage,
  AwardSectionBgImage,
  AwardSectionImageWrapper,
  AwardSectionWrapper,
  AwardParagraph,
  ParagraphText,
  SubTitleCommonStyle,
  FacilitiesSpan,
  AwardResponsiveImage,
  SliderResponsiveWrapper,
  SliderWebWrapper,
  AwardLeafWrapper,
  AwardCardResponsive,
  AwardsDots,
  AwardMainContainer,
  InternationalHeader,
  InternationalSpanText,
  InternationalParagraph,
};

export default FacilitiesStyle;
