import styled, { css } from "styled-components";
import waveImage from "../images/homePage/waveBg.png";
import FacilityFlowerBg from "../images/homePage/facilityFlowerBg.png";
import FlowerBg from "../images/homePage/flowerBg.png";

const QuoteSectionWrapper = styled.section`
  display: flex;
  align-items: flex-end;
  margin-top: 10rem;
  position: relative;
  padding: 1rem 1rem 1rem 0;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 13rem;
  }
`;
const CarouselWrapper = styled.main`
  position: absolute;
  left: 0;
  right: 0;
  top: -15rem;

  @media (max-width: 768px) {
    margin-bottom: 10rem;
    top: ${(props) => (props.responsiveTop ? props.responsiveTop : "-20rem")};
  }
`;
const SingleSectionWrapper = styled.div`
  margin: ${(props) => (props.margin ? `${props.margin}` : "2rem 0")};
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: ${(props) =>
      props.midResponsive ? `${props.midResponsive}` : "0"};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: ${(props) =>
      props.midResponsive ? `${props.midResponsive}` : "0"};
  }
  @media (max-width: 768px) {
    margin: ${(props) =>
      props.responsiveMargin ? props.responsiveMargin : "3rem 0 0rem"};
  }
  @media (max-width: 430px) {
    margin: ${(props) =>
      props.responsiveMargin ? props.responsiveMargin : "2rem 0"};
  }
  > h2 {
    text-align: center;
    margin-bottom: ${(props) =>
      props.customMarginBottom ? props.customMarginBottom : "4rem"};
  }
`;
const InfraSectionWrapper = styled(SingleSectionWrapper)`
  @media (max-width: 1024px) {
    display: none;
  }
`;
const QuoteTextWrapper = styled.div`
  align-self: center;
  padding: 0 2rem;
  width: 75%;
  margin: auto;

  h3 {
    text-align: justify;
    text-justify: distribute;
    text-align-last: left;
    word-spacing: -1px;
  }
  @media (max-width: 1199px) {
    margin-top: 6rem;
  }
  > i {
    font-family: "Accanthis-StdItalic";
    font-style: italic;
    font-weight: 400;
    font-size: 20px;
    line-height: 82px;
    color: #777777;
    @media (max-width: 1024px) {
      font-size: 28px;
      line-height: 50px;
    }
  }
  > h3 {
    font-family: ${(props) =>
      props.font ? props.font : "Accanthis-StdRegular"};
    font-style: normal;
    font-weight: ${(props) => (props.size ? props.size : 400)};
    font-size: 20px;
    line-height: 40px;
    color: #1c1c1c;
    margin: 0;
    > i {
      font-family: "Accanthis-StdItalic";
      font-style: italic;
      font-weight: 400;
      text-transform: capitalize;
      line-height: 70px;
      color: rgba(119, 119, 119, 1);
      font-size: 34px;
      @media (max-width: 1024px) {
        font-size: 20px;
        line-height: 50px;
      }
    }
    > a {
      text-decoration: none;
      color: blue;
      &:hover {
        text-decoration: underline;
      }
    }
    @media (max-width: 1024px) {
      font-size: 20px;
      line-height: 40px;
      padding: 1rem 0;
    }
  }

  @media (max-width: 768px) {
    margin-top: 3rem;
    padding: 0;
    margin: 0;
    width: 90%;
    > i,
    > h3 {
      font-size: 20px;
      line-height: 36.5px;
    }
  }
`;

const BuddySectionWrapper = styled.section`
  background: url(${waveImage}) no-repeat;
  background-size: cover !important;
  text-align: center;
  padding: 6.5rem 3rem;
  position: relative;
  @media (max-width: 1024px) {
    background: rgba(74, 103, 82, 0.1);
    padding: 2.5rem 0.75rem;
  }
  > h2 {
    font-family: "Accanthis-Bold";
    font-style: normal;
    font-weight: 700;
    font-size: 48px;
    line-height: 106.3%;
    letter-spacing: -0.01em;
    color: #331b3b;
    margin: 3.5rem 0 3rem 0;
    > span {
      font-family: "Accanthis-Regular";
      display: inline-block;
      margin-right: 0.5rem;
      font-weight: 400;
    }
  }
  > p {
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 400;
    font-size: 24px;
    width: 95%;
    margin: 0 auto;
    line-height: 38px;
    color: #3d3d3d;
  }

  @media (max-width: 768px) {
    padding: 2.5rem 1rem;
    > h2 {
      font-size: 24px !important;
      line-height: 25.51px !important;
      margin: 0 0 3rem 0;
      ${(props) =>
        props.customSubTitle
          ? `
      > span {
        font-family: "Accanthis-Bold" !important;
      }
      > svg{
        height: 14px;
        width: 13px;

      }
      `
          : ""}
    }
    > p {
      width: 90%;
      font-size: 14px;
    }
  }
`;
const BuddySectionImageWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 2rem;
  margin-top: ${(props) => (props.forInternational ? "10rem" : "8rem")};
  @media (min-width: 680px) and (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    grid-gap: ${(props) => (props.forInternational ? "3rem" : "2rem")};
    ${(props) => (props.forInternational ? "row-gap: 30vh;" : "")}
  }
  @media (max-width: 550px) {
    grid-template-columns: repeat(1, 1fr);
    margin-top: ${(props) => (props.forInternational ? "8rem" : "6rem")};
    ${(props) => (props.forInternational ? "grid-gap: 20vh;" : "")}
  }
  @media (min-width: 800px) and (max-width: 900px) {
    row-gap: 20vh;
  }
  @media (min-width: 550px) and (max-width: 680px) {
    grid-template-columns: repeat(2, 1fr);
    margin-top: ${(props) => (props.forInternational ? "6rem" : "6rem")};
  }

  ${(props) =>
    props.forInternational &&
    css`
      > div {
        div:nth-child(2) {
          p {
            text-align: center !important;
            text-align-last: center !important;
            // font-size: 14px !important;
            span {
              font-size: 20px !important;
            }
          }
        }
      }
    `}
`;
const BuddySectionBgImage = styled.img`
  position: absolute;
  width: 180px;
  height: 355px;
  left: 0;
  bottom: 157px;
  @media (max-width: 1024px) {
    display: none;
  }
`;
const TabsSectionWrapper = styled.div`
  background: #fff;
  top: 0;
  margin: ${(props) => (props.margin ? props.margin : "1rem 0 3.75rem 0")};
  width: 100%;
  > div {
    width: auto;
  }
  z-index: ${(props) => (props.tabIndex ? "1002" : "1000")};
  @media (max-width: 1199px) and (min-width: 992px) {
    margin:0 0 2.5rem 0; 
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin:0 0 2.5rem 0; 

  }
  @media (max-width: 768px) {
    margin:0 0 1.875rem;
    min-height: 56px;
  }

  ${(props) =>
    props.forGurugen &&
    css`
      ul {
        justify-content: flex-start;
        gap: 25px;
      }
    `}
`;
const QuoteImageWrapper = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;
const QuoteImageSubWrapper = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: flex;
  }
`;
const ValidationText = styled.div`
  display: flex;
  > p {
    color: red;
    font-size: 12px;
  }
`;
const FlowerImage = styled.div`
  background: ${(props) =>
    props.title === "delhi"
      ? `url(${FacilityFlowerBg})`
      : `url(${FlowerBg})`}no-repeat;
  height: 355px;
`;
const DinningFlower = styled.div`
  background: url(${FlowerBg}) no-repeat;
  background-position: right;

  @media (max-width: 1024px) {
    background: none;
  }
`;
const DelhiHealthStudioFlower = styled.div`
  background: url(${FacilityFlowerBg}) no-repeat;
  background-position: right 30%;

  @media (max-width: 1024px) {
    background: none;
  }
`;
const FacilitiesOverflowWrapper = styled.section`
  @media (max-width: 768px) {
    // overflow-x: hidden;
  }
`;
export const PersonalisedtextWrapper = styled.div`
  > h2 {
    font-family: "Accanthis-Bold";
    font-style: normal;
    font-weight: 500;
    font-size: 35px;
    line-height: 106.3%;
    letter-spacing: -0.01em;
    color: #331b3b;
    margin: 3.5rem 0 1.5rem 0;
    > span {
      font-family: "Accanthis-Bold";
      display: inline-block;
      margin-right: 0.5rem;
      font-weight: 400;
    }
  }
  > p {
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    width: 95%;
    margin: 0 auto;
    line-height: 33px;
    color: #3d3d3d;
  }

  @media (max-width: 768px) {
    padding: 0.5rem 1rem 2.5rem;
    > h2 {
      font-size: 24px !important;
      line-height: 25.51px !important;
      margin: 0 0 3rem 0;
      ${(props) =>
        props.customSubTitle
          ? `
      > span {
        font-family: "Accanthis-Bold" !important;
      }
      > svg{
        height: 14px;
        width: 13px;

      }
      `
          : ""}
    }
    > p {
      width: 90%;
      font-size: 14px;
    }
  }
`;
export {
  QuoteSectionWrapper,
  SingleSectionWrapper,
  InfraSectionWrapper,
  QuoteTextWrapper,
  BuddySectionWrapper,
  BuddySectionImageWrapper,
  BuddySectionBgImage,
  CarouselWrapper,
  TabsSectionWrapper,
  QuoteImageWrapper,
  QuoteImageSubWrapper,
  ValidationText,
  FlowerImage,
  DinningFlower,
  DelhiHealthStudioFlower,
  FacilitiesOverflowWrapper,
};
