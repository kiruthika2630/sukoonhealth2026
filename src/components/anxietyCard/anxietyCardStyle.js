import styled from "styled-components";
import { FlexContainer } from "../../styles/commonStyle";

import variables from "../../styles/variables";

const { colors } = variables;

const AnxdietyCardWrapper = styled(FlexContainer)`
  display: flex !important;
  flex-direction: column !important;
  background: ${colors.light};
  align-items: flex-end;
  box-shadow: 0px 0px 9px rgba(0, 0, 0, 0.25);
  border-radius: 18px;
  padding: 0 1rem;
  height: ${(props) =>
    props.cardHeight ? props.cardHeight : "277px"} !important;
  z-index: 2;
  position: relative;
  a {
    font-family: "Lato-Bold";
    font-size: 20px;
    font-weight: 700;
    line-height: 32px;
    color: #13443e;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    span{
      margin: 5px 0 0;
    }
    }
    &:visited {
      color: #13443e;
    }
  }
  > p {
    font-family: "Lato-Regular";
    font-style: normal;
    font-size: 16px;
    line-height: ${(props) => (props.intStyle ? "26px" : "36px")};
    padding: ${(props) => (props.intStyle ? "2rem 0" : "0")};
    color: ##331b3b;
    text-align: left;
    margin-top: 0;
    margin-bottom: 3rem;
  }
  > img {
    position: absolute;
    height: ${(props) => (props.imageheight ? props.imageheight : "85%")};
    width: 65%;
    left: 0;
    right: 0;
    margin-left: auto;
    margin-right: auto;
    top: -78px;
    bottom: 110px;
  }
  @media (min-width: 800px) and (max-width: 1150px) {
    img {
      height: 50%;
      width: 50%;
    }
  }
  @media (min-width: 800px) and (max-width: 990px) {
    height: 310px;
    p {
      margin-top: 40%;
      padding: 0rem;
    }
  }
  @media (max-width: 768px) {
    ${(props) =>
      props.intStyle
        ? " margin-top: 4rem;"
        : `
        margin-bottom:6rem;
    `}
    height: ${(props) => (props.intStyle ? "fit-content" : "277px")}!important;
    max-height: ${(props) =>
      props.intStyle ? "fit-content" : "280px"}!important;
    p {
      font-size: 14px;
      line-height: 28px;
      padding: 2rem 0 1rem 0;
    }
    img {
      width: fit-content;
    }
  }
  @media (max-width: 768px) {
    img {
      width: auto;
      top: -90px;
    }
  }
  @media (max-width: 350px) {
    max-height: fit-content;
    img {
      width: auto;
      height: ${(props) => (props.fromPath === "home" ? "85%" : "50%")};
    }
  }
`;
const CardSpanTitle = styled.span`
  font-family: "Lato-Bold";
  font-size: 36px;
  font-weight: 600;
  line-height: 44px;
  letter-spacing: 0em;
  color: #272727;
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 28px;
    line-height: 44px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 28px;
    line-height: 44px;
  }
  @media (max-width: 768px) {
    font-size: 22px;
    line-height: 26.4px;
  }
`;
export const ImageWrapper = styled.div`
  height: ${(props) => (props.intStyle ? "120px" : "60%")};
  width: 100%;
  position: relative;

  > div {
    height: 274px;
    width: 274px;
    position: absolute;
    bottom: 0;
    left: 10vh;
  }
  img {
    width: 100%;
    height: 100%;
  }
  @media (min-width: 1900px) {
    > div {
      left: 30%;
    }
  }
  @media (min-width: 1650px) and (max-width: 1900px) {
    > div {
      left: 25%;
    }
  }
  @media (min-width: 800px) and (max-width: 1250px) {
    > div {
      left: 5px;
      width: 100%;
    }
  }
  @media (min-width: 680px) and (max-width: 900px) {
    img {
      width: fit-content;
      height: fit-content;
    }
  }
  @media (min-width: 680px) and (max-width: 800px) {
    > div {
      left: 0vh;
    }
  }
  @media (min-width: 480px) and (max-width: 680px) {
    height: ${(props) => (props.intStyle ? "60px" : "60%")};
    > div {
      left: -35px;
      bottom: -94px;
    }
  }
  @media (max-width: 480px) {
    > div {
      left: 0vh;
    }
  }
  @media (max-width: 350px) {
    > div {
      left: 0vh;
    }
  }
  @media (max-width: 680px) {
    img {
      width: 181px;
      height: 147px;
    }
    height: ${(props) => (props.intStyle ? "50px" : "60%")};
    > div {
      left: 50%;
      transform: translateX(-50%);
      bottom: -100px;
    }
  }
`;
export const TextWrapper = styled.div`
  width: 100%;
  > p {
    font-family: "Lato-Regular";
    font-size: 16px;
    line-height: ${(props) => (props.intStyle ? "26px" : "36px")};
    padding: ${(props) => (props.intStyle ? "1rem 0" : "0")};
    color: ##331b3b;
    margin-top: 0;
    ${(props) =>
      props.cardfor === "homepage" &&
      `
    // text-align: center;
    `}
  }
`;
const SubParaWrapper = styled.p`
  font-family: "Lato-Regular";
  font-size: 18px !important;
  font-weight: 400;
  line-height: 36px;
  color: #656565;
  @media (max-width: 1199px) and (min-width: 992px) {
    // font-size: 20px;
    line-height: 36px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    // font-size: 20px;
    line-height: 36px;
  }
  @media (max-width: 768px) {
    // font-size: 18px;
    line-height: 28px;
    padding: 0 !important;
  }
`;
const ModalTextWrapper = styled.p`
  font-family: "Lato-Bold" !important;
  font-size: 20px !important;
  font-weight: 700 !important;
  line-height: 32px !important;
  color: #13443e !important;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  cursor: pointer;
  width: 80%;
  margin: 0 auto;
  span {
    margin: 5px 0 0;
  }
  @media (max-width: 768px) {
    justify-content: center;
    font-size: 18px !important;
    padding: 0rem 0 !important;
    width: 100%;
    span {
      margin: 5px 0 0 8px;
    }
  }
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
export {
  AnxdietyCardWrapper,
  CardSpanTitle,
  SubParaWrapper,
  ModalTextWrapper,
  modalStyle,
};
