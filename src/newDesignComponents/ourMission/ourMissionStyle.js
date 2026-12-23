import styled from "styled-components";
import FlowerBg from "../../newDesignImages/ourmission/flower_bg.jpg";
import ResponsiveFlowerBg from "../../newDesignImages/ourmission/reponsive_flower_bg.jpg";

const OurMissionWrapper = styled.section`
  background: url(${FlowerBg}) top left no-repeat, #f5f7f6;
  background-size: auto;
  background-blend-mode: multiply;
  margin: 1rem 0px 3rem;                      //doubt in this line
  position: relative;
  z-index: 1;
  @media screen and (max-width: 1199px) and (min-width: 768px) {
    margin: 0rem 0 1.438rem;
  }
  @media (max-width: 768px) {
    margin: 1rem 0;
    background: url(${ResponsiveFlowerBg}) top right no-repeat, #f5f7f6;
  }
`;
const OurMissionTextWrapper = styled.div`
  padding: 2rem;
  max-width: 1440px;
  margin: 0 auto 0.9375rem;
  h2 {
    font-family: "Lucida-Bold";
    font-size: 36px;
    font-weight: 600;
    line-height: 44px;
    margin: 0 0 1rem;
    color: #000000;
    z-index: 1;

    @media screen and (max-width: 1199px) and (min-width: 768px) {
      font-size: 32px;
      line-height: 42px;
      margin: 0 0 0.5rem;
    }
    @media screen and (max-width: 768px) {
      font-size: 24px !important;
      line-height: 32px !important;
      margin-bottom: 10px;
    }
  }
  p {
    font-family: "Lato-Regular";
    font-size: 20px;
    font-weight: 400;
    line-height: 30px;
    margin: 0;
    color: #656565;
    width: 85%;
    @media screen and (max-width: 1199px) and (min-width: 768px) {
      font-size: 18px;
      line-height: 28px;
    }
    @media screen and (max-width: 768px) {
      font-size: 16px;
      line-height: 24px;
    }
  }
  @media (max-width: 1600px) {
    margin: 1.2rem 2rem 0.9375rem;
  }
  @media (max-width: 1450px) {
    margin: 0.5rem 3rem 0.9375rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 0rem 3.125rem 0.9375rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 0rem 3.125rem 0.9375rem;
  }
  @media (max-width: 768px) and (min-width: 361px) {
    margin: 1rem;
    padding: 2rem 0;
  }
  @media (max-width: 430px) {
    margin: 0.5rem 1rem 1rem 1rem;
  }
`;
const LeafBgWrapper = styled.img`
  position: absolute;
  top: 0;
  right: 0;
  z-index: 0;
  @media (max-width: 768px) {
    display: none;
  }
`;
export { OurMissionWrapper, OurMissionTextWrapper, LeafBgWrapper };
