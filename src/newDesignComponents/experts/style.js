import styled from "styled-components";
import variables from "../../styles/variables";
import {
  TestMonialRightArrow,
  TestmonialCustomArrow,
  TestmonialSingleArrow,
  TestmonialSliderArrow,
} from "../ourTestimonials/ourTestimonialStyle";
const { colors } = variables;

export const ExpertsContainer = styled.div`
  padding: ${(props) =>
    props.disorderPage
      ? props.locationProp
        ? "2.5rem 5rem 0rem"
        : "2rem 5rem 0.675rem"
      : props.locationProp
      ? "1rem 5rem 0rem"
      : "3.75rem 5rem 1rem"};
  max-width: 1440px;
  margin: auto;
  min-height: auto;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2.5rem 3.125rem 0rem;
    .slick-slide {
      margin: 0 10px !important;
    }
    .slick-slide:first-child {
      margin: 0 20px 0 0px !important;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2.5rem 3.125rem 0rem;
    .slick-slide {
      margin: 0 10px !important;
    }
    .slick-slide:first-child {
      margin: 0 10px 0 0px !important;
    }
  }
  @media (max-width: 768px) {
    padding: 0rem 2rem;
    min-height: 850px;
  }
  @media (max-width: 768px) {
    padding: ${({ disorderPage }) =>
      disorderPage ? "10px 1rem" : "1.875rem 1rem 30px"};
    min-height: 100%;
    .slick-slide {
      margin: 0 30px 0 -8px !important;
    }
  }
`;

export const ExpertsHeaderWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 35px;
  @media screen and (max-width: 768px) {
    margin-bottom: 20px;
  }
`;

export const BtnWrapper = styled.div`
  button {
    font-size: 20px;
    padding: 9px 23px;
    font-family: "Lato-Bold";
    font-weight: 700;
    border-radius: 5px;
    line-height: 24px;
    letter-spacing: 0em;
    &:hover {
      color: #fff;
      background-color: #13443e;
      box-shadow: 0 0 11px rgba(33, 33, 33, 0.6);
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    button {
      padding: 0.75rem 1rem;
      line-height: 20px;
      font-size: 18px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    button {
      padding: 0.75rem 1rem;
      line-height: 20px;
      font-size: 18px;
    }
  }
  @media (max-width: 820px) {
    button {
      font-size: 18px;
    }
  }
  @media (max-width: 768px) {
    display: none;
  }
`;

export const TitleContainer = styled.div`
  width: ${(props) =>
    props.fullWidth ? "100%" : props.newHomePage ? "68%" : "72%"};
  @media (max-width: 1322px) {
    width: ${(props) =>
      props.fullWidth ? "100%" : props.newHomePage ? "68%" : "72%"};
  }
  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ExpertsH3Subtitle = styled.h3`
  font-family: "Lato-Bold";
  font-size: 24px;
  line-height: 32px;
  color: #272727;
  margin: 10px 0 0;
  font-weight: 600;
  @media (max-width: 768px) {
    font-size: 18px;
    line-height: 24px;
  }
`;

export const TabWrapper = styled.div`
  margin: ${(props) =>
    props.disorderPage ? "1.65rem 0 0rem" : "1.65rem 0 1rem"};
  overflow-x: scroll;
  display: flex;
  justify-content: start;
  gap: 20px;
  @media screen and (min-width: 1200px) {
    overflow-x: ${(props) => (props.disorderPage ? "hidden" : "scroll")};
  }
  @media (min-width: 1440px) {
    justify-content: start;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    gap: 15px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    gap: 15px;
  }
  @media (max-width: 768px) {
    margin: 0rem 0 0rem;
    overflow-x: scroll;
    gap: 10px;
  }
  @media (min-width: 600px) {
    &::-webkit-scrollbar {
      height: 5px !important; /* width of the entire scrollbar */
    }
    &::-webkit-scrollbar-thumb {
      background-color: #888 !important; /* color of the scroll thumb */
      border-radius: 6px !important; /* rounded corners of the scroll thumb */
    }

    /* Handle on hover */
    &::-webkit-scrollbar-thumb:hover {
      background-color: #555 !important; /* color of the scroll thumb on hover */
    }

    /* Track */
    &::-webkit-scrollbar-track {
      background: #f1f1f1 !important; /* color of the track */
    }

    /* Handle on active */
    &::-webkit-scrollbar-thumb:active {
      background-color: #333 !important; /* color of the scroll thumb when clicked */
    }
  }
`;

export const TabContentsContainer = styled.div`
  background-color: ${(props) => (props.active ? "#e6fff7" : "#fff")};
  border: 1px solid ${(props) => (props.active ? "#e6fff7" : "#DDDDDD")};
  max-width: 286px;
  @media (max-width: 1199px) and (min-width: 992px) {
    max-width: 270px;
    height: 48px;
    min-width: 265px !important;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    max-width: 270px;
    height: 48px;
    min-width: 265px !important;
  }
  @media (min-width: 1024px) {
    min-width: 260px;
  }
  width: fit-content;
  display: flex;
  justify-content: center;
  flex-direction: column;
  cursor: pointer;
  height: 47px;
  width: 286px;
  border-radius: 15px;
  text-align: center;
  margin: 0 0 1rem;
  p {
    font-family: "Lato-Regular";
    font-size: 20px;
    line-height: 24px;
    font-weight: 700;
    color: ${(props) => (props.active ? "#13443E" : "#484848")};
    text-transform: capitalize;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    p {
      font-size: 18px;
      line-height: 24px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    p {
      font-size: 18px;
      line-height: 24px;
    }
  }
  @media (max-width: 768px) {
    padding: 0.5rem 2rem;
    p {
      font-size: 16px;
    }
  }
  @media (max-width: 768px) {
    padding: 0rem 1rem;

    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 160px;
    max-height: 38px;
    border-radius: 10px;
    align-items: center;
    p {
      margin: 0;
      font-size: 12px;
      line-height: 18px;
      width: max-content;
      font-weight: ${(props) => (props.active ? "600" : "400")};
    }
  }
`;

export const DoctorContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  justify-content: space-between;
  gap: 34px;

  @media (min-width: 1440px) {
  }
  @media (max-width: 768px) {
    display: flex;
    overflow-x: scroll;
    gap: 0;
  }
`;
export const ViewAllContainer = styled.div`
  padding: ${({ disorderPage }) => (disorderPage ? "0" : "1.75rem 0 0rem")};
  margin: 0;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  font-family: "Lato-Regular";
  font-weight: 700;
  font-size: 20px;
  line-height: 24px;
  a {
    color: ${(props) =>
      props.disorderPage ? "#FFFFFF" : "rgba(39, 39, 39, 1)"};
    display: flex;
    align-items: center;
    img {
      filter: ${(props) =>
        props.disorderPage
          ? "brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(0%) hue-rotate(194deg) brightness(103%) contrast(103%)"
          : "unset"};
    }
    div {
      margin-top: 1px;
      height: 24px;
    }z
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0.5rem 0;
    margin: 1.5rem 0 0.25rem;
    font-size: 18px;
    line-height: 20px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0.5rem 0;
    margin: 1.5rem 0 0.25rem;
    font-size: 18px;
    line-height: 20px;
  }
  @media screen and (min-width: 769px) {
    &.mobile-view-btn {
      display: none;
    }
  }
  @media (max-width: 768px) {
    display: ${({ disorderPage }) => (disorderPage ? "block" : "none")};
    padding: 1rem 1rem 0;
    width: calc(100% - 65px);
    a {
      width: 100%;
      border: 1.5px solid #ffffff;
      border-radius: 12px;
      text-align: center;
      padding: 11px 16px;
      font-size: 16px;
      line-height: 20px;
      justify-content: center;
    }
  }
`;

export const ResponsiveDoctorFooter = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    gap: 11px;
    button {
      padding: 1rem 1.5rem;
    }
    > a {
      height: 41px;
      width: 166px;
      border: 2px solid #13443e;
      border-radius: 4px;
      div {
        border: 0px solid #13443e;
        padding: 0rem 0rem;
        height: 41px;
        min-height: 41px;
        p {
          color: #13443e;
          font-size: 16px;
          font-family: "Lato-Regular";
          font-weight: 600;
          line-height: 20px;
          text-align: center;
          margin: 0;
          height: inherit;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      }
    }
  }
  @media (max-width: 768px) {
    button {
      border-radius: 4px;
      font-size: 16px;
      line-height: 20px;
      padding: 0.75rem 0rem;
      height: 44px;
      width: 166px;
    }
  }
  @media (max-width: 360px) {
    button {
      padding: 1rem;
    }
    > a {
      div {
        padding: 0 3rem;
      }
    }
  }
  @media (max-width: 350px) {
    flex-direction: column;
    grid-gap: 16px;
    button {
      padding: 1rem 0.5rem;
      height: auto;
      width: auto;
    }
    > a {
      height: auto;
      width: auto;
      div {
        padding: 0.3rem 0.5rem;
      }
    }
  }
`;

export const modalStyle = {
  overlay: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "33333",
  },
  content: {
    background: colors.light,
    maxWidth: "1200px",
    position: "static",
    maxHeight: "92vh",
    padding: "2rem",
    boxSizing: "border-box",
    boxShadow: "0px 0px 24px 0px #00000012",
    borderRadius: "10px",
    border: "1px solid #E0E0E0",
  },
};
export const ContentLoaderWrapper = styled.div`
  border-radius: 10px;
  position: relative;
  height: 100%;
  @media (max-width: 1380px) {
    rect:nth-child(n + 4) {
      display: none;
    }
  }

  @media (max-width: 1200px) {
    rect:nth-child(n + 3) {
      display: none;
    }
  }

  @media (max-width: 992px) {
    rect:nth-child(n + 4) {
      display: none;
    }

    rect:nth-child(n + 3) {
      display: block;
    }
  }
  @media (max-width: 768px) {
    min-width: 231px;
    border-radius: 4px;
  }

  @media (max-width: 400px) {
    min-height: 430px;
  }
`;

export const ExpertsCustomArrow = styled(TestmonialCustomArrow)`
  justify-content: start;
`;
export const ExpertsLeftArrow = styled(TestmonialSingleArrow)`
  margin-right: 1rem;
  cursor: pointer;
  border: 2px solid #000000;
  border-radius: 50%;
  width: 35px;
  height: 34px;
`;
export const ExpertsRightArrow = styled(TestMonialRightArrow)`
  margin-right: 1rem;
  cursor: pointer;
  border: 2px solid #000000;
  border-radius: 50%;
  width: 35px;
  height: 34px;
`;
export const ExpertSliderArrow = styled(TestmonialSliderArrow)`
  padding: 3rem 1.5rem 0rem 0px;
  @media screen and (max-width: 1199px) and (min-width: 768px) {
    padding: 2.625rem 1.5rem 0rem 0px;
  }
  @media (max-width: 768px) {
    padding: 1rem 0 2rem;
  }
  @media (max-width: 350px) {
    padding: 0rem 0 1rem;
  }
`;
export const ExpertsWebTabWrapper = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;
export const ExpertsRespTabWrapper = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: block;
  }
`;
