import styled from "styled-components";

import FacilitiesHeader from "../../images/facilities/facilities_header_bg.png";
import variables from "../../styles/variables";

const { colors } = variables;

const FacilitiesHeaderCardContainer = styled.div`
  background-image: ${(props) =>
    props.bgImage ? `url(${props.bgImage})` : `url(${FacilitiesHeader})`};
  background-repeat: no-repeat;
  background-size: cover;
  border-radius: 0px;
  padding: ${(props) => (props.customStyle ? "0rem" : "0rem 3rem 0 0")};
  // height: ${(props) => (props.customStyle ? "85vh" : "70vh")};
  display: flex;
  align-items: center;
  height: ${(props) => (props.height ? props.height : "700px")};
  background-position: bottom;
  margin-bottom: 60px;
  @media (max-width: 1024px) {
    padding: 0rem 0rem;
    margin-bottom: 40px;
    background-image: ${(props) =>
      props.bgImage
        ? `url(${props.responsiveImage})`
        : `url(${FacilitiesHeader})`};
    height: ${(props) =>
      props.international
        ? "400px"
        : props.customStyle === "blog"
        ? props.responsiveHeight
          ? props.responsiveHeight
          : "auto"
        : props.customStyle
        ? "482px"
        : "50vh"};
    h1 {
      text-align: left;
    }
  }
  @media screen and (max-width: 768px) {
    margin-bottom: 20px;
    height: 416px;
  }
  @media screen and (max-width: 340px) {
    height: 500px;
  }
`;

const FacilitiesLabel = styled.p`
  font-family: Lato-Bold;
  font-size: 24px;
  line-height: 20px;
  letter-spacing: 0px;
  text-align: left;
  margin-bottom: 1rem;
  color: ${colors.light};
`;
export const FacilitiesLabelGurugon = styled(FacilitiesLabel)`
  color: #fff;
  font-family: "Lato-Regular";
  font-size: 22px;
  font-weight: 600;
  line-height: 38px;
  letter-spacing: 0.5px;
  @media screen and (max-width: 1199px) {
    font-size: 18px;
    line-height: 32px;
  }
  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 30px;
    letter-spacing: 0em;
    margin: 0rem 0 0.75rem;
  }
`;
const FacilitiesSpanWrapper = styled.span`
  font-family: Lato-Regular;
  font-size: 24px;
  font-weight: ${(props) => (props.title === "Blog" ? "400" : "500")};
  line-height: 36px;
  letter-spacing: 0em;
  text-align: left;
  // width: ${(props) => (props.title === "Delhi" ? "100%" : "86%")};
  width: ${(props) =>
    props.title === "Blog" ? "85%" : props.international ? "81%" : "100%"};
  display: ${(props) => (props.title === "Blog" ? "flex" : "block")};
  max-width: 1440px;
  margin-bottom: 27px;
  a {
    text-decoration: underline;
    color: #fff;
    font-weight: 700;
    &:hover {
      text-decoration: underline;
    }
    &:visited {
      color: #fff;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 22px;
    line-height: 32px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 22px;
    line-height: 32px;
  }
  @media (max-width: 768px) {
    font-size: 14px;
    line-height: 24px;
    width: ${(props) => (props.title === "Blog" ? " 100%" : "100%")};
    display: block;
    max-width: max-content;
  }
`;

const FacilitiesContainer = styled.div`
  width: 655px;
  // border-radius: 8px;
  height: 100%;
  background: linear-gradient(
    101.26deg,
    rgba(0, 0, 0, 0.6) 46.01%,
    rgba(0, 0, 0, 0) 108.45%
  );
  display: flex;
  flex-direction: column;
  justify-content: center;
  @media (max-width: 768px) {
    height: 100%;
    // background: none;
  }
  @media (max-width: 1024px) {
    h2 {
      text-align: left;
    }
  }
`;

export const FacilitiesContainerGurugon = styled(FacilitiesContainer)`
  width: 100%;
  border-radius: 0;
  @media (max-width: 768px) {
    justify-content: ${(props) => (props.international ? "center" : "start")};
  }
`;
const FacilitiesTextWrapper = styled.div`
  padding: 1.5rem;
  h1 {
    color: #fff;
    font-size: 36px;
  }

  @media (max-width: 768px) {
    padding: 1.5rem 1.5rem 1.85rem;
    padding-bottom: 1.85rem !important;
    h1 {
      font-size: 20px !important;
    }
    span {
      margin: 0;
    }
  }
`;
export const FacilitiesTextGurugon = styled(FacilitiesTextWrapper)`
  // background: rgba(255, 255, 255, 0.65);
  h1 {
    margin: 0 0 0.2rem 0;
    width: ${(props) => (props.title.includes("Bengaluru") ? "100%" : "86%")};
    font-size: ${(props) => (props.facilitiesPageProp ? "50px" : "50px")};
    line-height: 60px;
    span {
      font-size: 24px;
      line-height: 36px;
    }
  }
  width: ${(props) => (props.title.includes("Blog") ? "80%" : "auto")};
  margin: 2rem 4rem;
  padding: 1rem;
  color: #fff;
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 2rem 2rem;
    width: ${(props) => (props.title.includes("Blog") ? "70%" : "auto")};
    h1 {
      font-size: 44px;
      line-height: 56px;
      span {
        font-size: 22px;
        line-height: 32px;
      }
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 2rem 2rem;
    h1 {
      font-size: 44px;
      line-height: 56px;
      span {
        font-size: 22px;
        line-height: 32px;
      }
    }
  }
  @media (max-width: 400px) {
    h1 {
      width: 100%;
    }
  }
  @media (max-width: 768px) {
    margin: 0;
    padding: 1rem;
    width: 100%;
    box-sizing: border-box;
    h1 {
      margin: 0 0 0.75rem;
      font-size: ${(props) =>
        props.facilitiesPageProp ? "24px !important" : "24px !important"};
      line-height: 32px !important;
      span {
        font-size: 18px;
        line-height: 28px;
      }
    }
  }
  @media (max-width: 460px) {
    max-width: 100%;
    min-height: ${(props) => (props.pageTitle === "Delhi" ? "508px" : "auto")};
  }
`;

const FacilitiesButton = styled.div`
  display: none;

  @media (max-width: 900px) {
    display: flex;
    justify-content: center;
    padding: 2rem 0rem;
  }
`;
const FacilitiesBtnWrapper = styled.div`
  margin: 1rem 0 1.25rem;
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
  align-items: center;
  > button {
    padding: 0.625rem 1rem;
    font-size: 20px;
    font-family: "Lato-Bold";
    font-weight: 700;
    line-height: 24px;
    color: #484848;
    border-radius: 5px;
    &:hover {
      box-shadow: 0 0 11px rgba(255, 255, 255, 0.6);
      background: #fff;
      color: #484848;
    }
  }
  a {
    > button {
      padding: 1.25rem 4.35rem;
      font-size: 20px;
      font-family: "Lato-Bold";
      font-weight: 700;
      line-height: 24px;
      color: #484848;
      border-radius: 5px;
      &:hover {
        box-shadow: 0 0 11px rgba(255, 255, 255, 0.6);
        background: #fff;
        color: #484848;
      }
      @media (max-width: 1199px) {
        font-size: 18px;
        line-height: 22px;
      }
    }
  }
  #location_btn {
    padding: 1.1rem 3.1rem;
    font-size: 20px;
    font-family: "Lato-Bold";
    font-weight: 700;
    line-height: 24px;
    color: #ffffff;
    border-radius: 5px;
    border: 2px solid #ffffff;
    background: transparent;
    &:hover {
      background: #fff;
      color: #484848;
    }
    @media (max-width: 1199px) {
      font-size: 18px;
      line-height: 22px;
    }
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    a {
      > button {
        font-size: 18px;
        line-height: 22px;
      }
    }
    #location_btn {
      font-size: 18px;
      line-height: 22px;
    }
  }
  @media (max-width: 768px) {
    flex-wrap: nowrap;
    gap: 1rem;
    > button {
      font-size: 16px;
      padding: 0.65rem 1.25rem;
      line-height: 24px;
    }
    a {
      > button {
        font-size: 16px;
        padding: 0.75rem 0.5rem;
        line-height: 20px;
      }
    }
    #location_btn {
      font-size: 16px;
      padding: 0.55rem 0.75rem;
      line-height: 20px;
    }
  }
`;
const VideoSectionWrapper = styled.div`
  display: ${(props) => (props.show ? "block" : "none")};
  width: 100%;
  // max-width: 1440px;
  height: 680px;
  background: linear-gradient(180deg, #f0f8ff, #ffffff);
  border-radius: 5px;
  overflow: hidden;
  position: relative;

  iframe {
    width: 100%;
    height: 100%;
    border: none;
  }
  @media (max-width: 600px) {
    height: ${(props) => (props.show ? "auto" : "680px")};

    iframe {
      height: 260px;
    }
  }
`;
export {
  FacilitiesHeaderCardContainer,
  FacilitiesLabel,
  FacilitiesSpanWrapper,
  FacilitiesContainer,
  FacilitiesTextWrapper,
  FacilitiesButton,
  FacilitiesBtnWrapper,
  VideoSectionWrapper,
};
