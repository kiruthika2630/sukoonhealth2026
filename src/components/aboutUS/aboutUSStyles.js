import styled from "styled-components";
import variables from "../../styles/variables";
const AboutUSWrapper = styled.div`
  padding: 3rem 0 0rem 5rem;
  position: relative;
  button {
    padding: 1rem;
  }

  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 3rem 3rem 2.5rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 3rem;
  }
  @media (max-width: 768px) {
    padding: 1.25rem 1rem;
    button {
      display: none;
    }
  }
  @media (max-width: 450px) {
    min-height: 732px;
    position: absolute;
  }
`;
const SubTitle = styled.p`
  margin: 0;
  font-family: "Lucida-Regular";
  margin-top: -10px;
  margin-bottom: 12px;
  font-size: 28px;
  color: ${(props) =>
    props.subHeaderColor ? props.subHeaderColor : " #656565"};
  font-weight: 400;
  line-height: ${(props) =>
    props.subLineHeight ? props.subLineHeight : "34px"};
  letter-spacing: 0em;
  a {
    text-decoration: underline;
    color: #13443e;
    font-weight: 700;
    &:hover {
      text-decoration: underline;
    }
    &:visited {
      color: #13443e;
    }
  }

  @media (max-width: 1199px) and (min-width: 768px) {
    font-size: 24px;
    line-height: ${(props) =>
      props.responsiveSubline ? props.responsiveSubline : "32px"};
    margin: ${(props) => (props.responsiveSubline ? "-5px 0 0" : "-10px 0 0 ")};
  }
  @media (max-width: 768px) {
    font-size: ${(props) => (props.mobResponsiveFont ? "18px" : "18px")};
    line-height: 24px;
    margin: 0 0 12px;
  }
`;
const AboutUstextContainer = styled.div`
  width: ${(props) => props.customWidth || "50%"};
  h2 {
    font-size: 44px;
  }
  span {
    font-family: "Lato-Regular";
    font-size: 24px;
    color: rgb(101, 101, 101);
    font-weight: 400;
    line-height: 36px;
    letter-spacing: 0em;
  }
  div {
    margin: 0 0 1rem;
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    span {
      font-size: 22px;
      line-height: 32px;
    }
  }
  @media (max-width: 768px) {
    width: 100%;
    h2 {
      margin-bottom: 1rem;
      font-size: 20px;
    }
    span {
      font-size: 18px;
      line-height: 28px;
    }
  }
`;

const AboutUSHeaderBgImage = styled.img`
  @media (max-width: 768px) {
    display: none;
  }
`;
const AboutUsheaderRespBgImage = styled.img`
  display: none;
  @media (max-width: 768px) {
    display: block;
    max-width: 300px;
  }
`;

const AboutUsmainContainer = styled.div`
  display: flex;
  align-items: center;
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
    margin: 0 0 1.5rem;
  }

  @media (min-width: 900px) and (max-width: 1150px) {
    > img {
      width: 45%;
    }
  }
`;
const VisionMissionWrapper = styled.div`
  margin: 2rem 0;
`;

const AboutUstabWrapper = styled.div`
  padding: 0rem 5rem;
  max-width: 1440px;
  margin: 0 auto;
  ul {
    justify-content: flex-start;
    gap: 5rem;
    li {
      padding: 1rem 2.5rem 1rem 1rem;
      font-family: Accanthis-Regular;
      font-size: 36px;
      line-height: 28px;
      letter-spacing: 0.5px;
      text-align: left;
    }
  }
  @media (max-width: 1199px) {
    padding: 0 3rem;
  }
  @media (max-width: 768px) {
    padding: 1.25rem 1rem 0;
  }
  @media (max-width: 768px) {
    > div {
      display: contents;
    }
    ul {
      flex-wrap: nowrap;
      overflow: scroll;
      justify-content: space-around;
      gap: 2rem;
      width: 90%;
    }
    li {
      padding: 1rem 2.5rem 1rem 2.5rem;
      font-size: 12px !important;
    }
    .hxjXoG {
      border-bottom: 4px solid #37474f;
      border-radius: 2px;
    }
  }
`;
const AboutUsDoctorContainer = styled.div`
  padding: 0 5rem;
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0 3rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0 3rem;
  }
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

const AboutUsFacilitiesContainer = styled.div`
  padding: 0.1rem 5rem 1rem;
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 1199px) {
    padding: 28px 3rem 1rem;
  }
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;
const AboutUsFacilitiestabContainer = styled.div`
  padding: 0rem;

  li {
    font-family: Accanthis-Regular;
    font-size: 36px;
    font-weight: 400;
    line-height: 28px;
    letter-spacing: 0.5px;
    text-align: center;
    padding-left: 1.25rem;
    padding-right: 1.25rem;
    white-space: nowrap;
  }
  @media (max-width: 768px) {
    padding: 0 0 1rem;
  }
  @media (max-width: 768px) {
    // > div {
    //   display: contents;
    // }
    ul {
      min-width: auto;
    }
    li {
      font-size: 12px !important;
      padding: 0 !important;
    }
  }
`;
const MapsWrapper = styled.div`
  padding: 0;

  @media (max-width: 768px) {
    padding: 0 0.5rem;
  }
`;

export const SpanText = styled.span`
  font-size: 24px;
  line-height: 36px;
  a {
    text-decoration: underline;
    color: #13443e;
    font-weight: 700;
    &:hover {
      text-decoration: underline;
    }
  }
  @media (max-width: 1199px) {
    font-size: 18px;
    line-height: 28px;
  }
`;

export const AdditionaltextWrapper = styled.div`
  padding: 0 2.5rem;
  > div {
    h1 {
      margin: 0 0 1rem 0;
    }
  }
`;
const OurExpertsContainer = styled.div`
  display: flex;
  flex-direction: row;
  // justify-content: space-between;
  margin: 2rem 0;
  flex-wrap: wrap;
  gap: 1.5rem;
  @media (max-width: 1199px) {
    margin: 0.75rem 0;
    gap: 2rem;
  }
  @media (max-width: 600px) {
    justify-content: center;
    align-items: center;
    grid-gap: 1rem;
    margin: 0;
  }
`;
const VisionMissionMainWrapper = styled.div`
  margin: 3.75rem 0 0 5rem;
  padding: 2rem 0rem;
  background: #edf0ee;
  border-radius: 200px 0 0;
  @media (max-width: 1199px) and (min-width: 768px) {
    margin: 0 0 0;
    padding: 2rem 3rem;
  }
  @media (max-width: 768px) {
    border-radius: 0;
    margin: 0;
    padding: 1rem 1rem;
  }
`;
const VisionCardWrapper = styled.div`
  display: flex;
  justify-content: space-evenly;
  flex-wrap: wrap;
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 1250px) {
    grid-gap: 1.5rem;
  }
  @media (max-width: 768px) {
    grid-gap: 1.5rem;
    margin: 0 0 1rem;
  }
`;
const VisionSubCardWrapper = styled.div`
  box-shadow: 0px 0px 9px 0px #00000040;
  max-width: ${(props) => (props.isInternationalPage ? "325px" : "450px")};
  border-radius: 18px;
  padding: ${(props) =>
    props.isInternationalPage ? "0rem 1.5rem 1.5rem" : "1.5rem"};
  margin: ${(props) => (props.isInternationalPage ? "0" : "6rem 0 0")};
  background: #fff;
  h5 {
    font-family: "Lato-Regular";
    font-size: ${(props) => (props.isInternationalPage ? "24px" : "24px")};
    font-weight: 600;
    line-height: ${(props) => (props.isInternationalPage ? "32px" : "32px")};
    margin: 1rem 0;
    color: #272727;
    text-align: ${(props) => (props.isInternationalPage ? "left" : "left")};
    margin-bottom: 0;
  }
  p {
    font-family: "Lato-Regular";
    margin: 0.375rem 0;
    font-size: ${(props) => (props.isInternationalPage ? "18px" : "18px")};
    font-weight: 400;
    line-height: ${(props) => (props.isInternationalPage ? "28px" : "28px")};
    color: #656565;
    text-align-last: auto !important;
    text-align: ${(props) => (props.isInternationalPage ? "left" : "left")};
    a {
      text-decoration: underline;
      color: #13443e;
      font-weight: 700;
      &:hover {
        text-decoration: underline;
      }
    }
  }
  @media screen and (max-width: 1199px) and (min-width: 768px) {
    h5 {
      font-size: 20px;
      line-height: 28px;
    }
    p {
      font-size: 16px;
      line-height: 24px;
    }
  }
  @media (max-width: 768px) {
    padding-bottom: 0.5rem;
    h5 {
      font-size: 16px;
      line-height: 22px;
    }
    p {
      font-size: 14px;
      line-height: 22px;
    }
  }
`;
const VisionImageWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin: -7rem 0 0;
  img {
    max-height: 170px;
    min-width: ${(props) => (props.minWidth ? "215px" : "auto")};
  }
  @media (max-width: 768px) {
    img {
      max-height: 150px;
      min-width: auto;
    }
  }
`;
const VisionTitleWrapper = styled.div`
  margin: -10px auto 0;
  max-width: 1440px;
  p {
    margin-top: 4px;
  }
  @media (max-width: 1024px) {
    margin: 0;
  }
`;
const DashedCircleDiv = styled.div`
  height: 460px;
  width: 500.58758544921875px;
  border: 2px dashed rgba(0, 0, 0, 0.26);
  position: absolute;
  border-radius: 50%;
  top: 4rem;
  left: -5rem;
  z-index: -1;

  @media (max-width: 1024px) {
    display: none;
  }
`;
const VisionMainContainer = styled.div`
  position: relative;
  z-index: 1;
`;
const modalStyle = {
  overlay: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "33333",
  },
  content: {
    background: variables.colors.light,
    boxShadow: "0px 0px 24px 0px #00000012",
    border: "1px solid #E0E0E0",
    borderRadius: "10px",
    maxWidth: "1200px",
    position: "static",
    maxHeight: "92vh",
    padding: "2rem",
    boxSizing: "border-box",
  },
};
const InternationTitleWrapper = styled.div`
  display: flex;
  justify-content: center;
  @media (max-width: 768px) {
    h2 {
      font-size: 24px !important;
      line-height: 32px !important;
      text-align: left;
      margin-bottom: 1rem;
    }
  }
`;
const AboutUsBgContainer = styled.div`
  background: rgb(237, 240, 238);
  border-radius: 370px 0px 0px;
  margin: 3.75rem 0 0;
  @media (max-width: 1199px) {
    margin: 2.5rem 0 0;
  }
  @media (max-width: 1024px) {
    background: none;
    margin: 1rem 0 0;
  }
  @media (max-width: 768px) {
    margin: 0.875rem 0 0;
  }
`;
const AboutUsMaxWidth = styled.div`
  // max-width: 1440px;
  // margin: 0 auto;
`;
const AboutUsBlogTitle = styled.div`
  max-width: 1440px;
  margin: auto;
  padding: 0 5rem;
  @media (max-width: 1199px) {
    padding: 1rem 5rem 0;
  }
  @media (max-width: 1024px) {
    padding: 0 1rem;
  }
`;
const AboutUsRespBgContainer = styled.div`
  display: none;
  @media (max-width: 600px) {
    display: block;
    position: relative;
    img {
      width: 100%;
      min-height: 600px;
      max-height: 650px;
    }
  }
  @media (max-width: 400px) {
    img {
      width: 100%;
      min-height: 824px;
      max-height: max-content;
    }
  }
`;
const AboutPageFaqSection = styled.div`
  padding: 2rem 0rem 40px;
  @media (max-width: 768px) {
    padding: 1.875rem 0 0;
  }
`;
export {
  AboutUSWrapper,
  AboutUstextContainer,
  AboutUSHeaderBgImage,
  AboutUsmainContainer,
  VisionMissionWrapper,
  AboutUstabWrapper,
  AboutUsDoctorContainer,
  AboutUsFacilitiesContainer,
  AboutUsFacilitiestabContainer,
  MapsWrapper,
  OurExpertsContainer,
  VisionMissionMainWrapper,
  AboutUsheaderRespBgImage,
  VisionCardWrapper,
  VisionImageWrapper,
  VisionSubCardWrapper,
  VisionTitleWrapper,
  DashedCircleDiv,
  VisionMainContainer,
  modalStyle,
  InternationTitleWrapper,
  SubTitle,
  AboutUsMaxWidth,
  AboutUsBgContainer,
  AboutUsBlogTitle,
  AboutUsRespBgContainer,
  AboutPageFaqSection,
};
