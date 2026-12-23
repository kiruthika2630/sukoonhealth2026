import styled from "styled-components";
import { FlexContainer } from "../../styles/commonStyle";

const StaticContainer = styled.div`
  background: ${(props) =>
    props.bg ? `url(${props.bg})` : "rgba(237, 240, 238, 1)"};
  // border-top-right-radius: 16rem 6rem;
  // height: ${(props) => (props.cardName === "subscribe" ? "343px" : "269px")};
  // background-position:bottom;
  background-size: cover;
  padding: 2rem 4rem;
  background-repeat: no-repeat;
  @media (max-width: 810px) {
    height: auto;
    background: rgba(237, 240, 238, 1);
  }
  @media (max-width: 768px) {
    border-top-right-radius: 0px;
    padding: 1.25rem 1rem;
    margin: 2rem 0;
  }
`;

const StaticWrapper = styled(FlexContainer)`
  width: ${(props) => (props.cardName === "subscribe" ? "100%" : "100%")};
  height: 100%;
  align-items: center;
  // justify-content: space-between;
  @media (max-width: 1024px) {
    align-items: flex-start;
    justify-content: center;
    flex-direction: column;
    width: 100%;
  }
`;

const StaticTextWrapper = styled.div`
  width: ${(props) => (props.cardName === "subscribe" ? "65%" : "100%")};
  text-align: left !important;
  padding: ${(props) =>
    props.cardName === "subscribe"
      ? "3rem 0rem 2rem 0rem"
      : "2rem 0rem 2rem 0rem"};
  align-self: center;
  h2 {
    text-align: left !important;
  }

  button {
    padding: ${(props) =>
      props.cardName === "subscribe" ? "1.15rem 5.25rem;" : "1.15rem 1.55rem"};
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 700;
    line-height: 32px;
    letter-spacing: 0em;
    border-radius: 5px;
    margin: 1.45rem 0 0;
    &:hover {
      color: #fff;
      background-color: #13443e;
      box-shadow: 0 0 11px rgba(33, 33, 33, 0.6);
    }
  }
  h5 {
    margin: ${(props) =>
      props.cardName === "subscribe"
        ? "0.75rem 0 1.5rem !important"
        : "0.5rem 0 !important"};
  }
  @media (max-width: 1024px) {
    width: 100%;
    text-align: left !important;
  }
  @media (max-width: 768px) {
    padding: 0rem 0rem;
    h2 {
      font-family: "Lucida-Regular";
      font-size: 34px !important;
      font-weight: 400;
      line-height: 40px !important;
      letter-spacing: 0em;
      margin: 0;
    }
    h5 {
      margin: 4px 0 8px !important;
      font-size: 18px !important;
    }
  }
`;

const StaticImageWrapper = styled.div`
  img {
    width: ${(props) => (props.cardName === "subscribe" ? "100%" : "auto")};
    margin-top: ${(props) => (props.cardName === "subscribe" ? "0" : "0")};
    border-radius: 6px;
  }

  @media (max-width: 1024px) {
    margin-left: 0;
    text-align: center;
    width: -webkit-fill-available;
    height: -webkit-fill-available;
    img {
      width: -webkit-fill-available;
    }
  }

  @media (max-width: 600px) {
    img {
      width: 100%;
      position: relative;
    }
  }
`;

const SubScribeInputSection = styled.div`
  width: 74.5%;
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  @media (max-width: 1024px) {
    width: 100%;
  }
`;

export const StaticStyle = {
  StaticContainer,
  StaticWrapper,
  StaticTextWrapper,
  StaticImageWrapper,
  SubScribeInputSection,
};
