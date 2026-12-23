import styled, { css } from "styled-components";

const SecondaryTitle = styled.h1`
  font-family: ${(props) =>
    props.newDesign
      ? "Lucida Bright"
      : props.fontChangeStyle
      ? "Accanthis-Reguler"
      : "Accanthis-Bold"};
  font-style: normal;
  font-weight: ${(props) =>
    props.newDesign ? 600 : props.fontChangeStyle ? 500 : 500};
  font-size: ${(props) =>
    props.newDesign ? "50px" : props.fontChangeStyle ? "36px" : "34px"};
  line-height: ${(props) => (props.newDesign ? "60px" : "51px")};
  letter-spacing: -0.01em;
  color: ${(props) => (props.colorChange ? "#fff" : "#331B3B")} !important ;
  margin: 0 0 12px 0;

  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: ${(props) => (props.newDesign ? "44px" : "34px")};
      line-height: ${(props) => (props.newDesign ? "56px" : "51px")};

  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: ${(props) => (props.newDesign ? "44px" : "34px")};
      line-height: ${(props) => (props.newDesign ? "50px" : "51px")};

  }

  @media (max-width: 768px) {
    font-size: ${(props) => (props.newDesign ? "24px !important" : "24px")};
    line-height: ${(props) => props.newDesign && "32px !important"};
    letter-spacing: 0em !important;
    text-align: center;
  }
  > span {
    display: block;
    font-family: ${(props) =>
      props.newDesign
        ? "Lato-Regular"
        : props.fontChangeStyle
        ? "Accanthis-Regular"
        : "Accanthis-Regular"};
    font-style: normal;
    font-weight: 400;
    ${(props) =>
      props.spanStyle &&
      css`
        font-size: 20px;
      `}
    ${(props) =>
      props.spanMargin &&
      css`
        margin: ${props.spanMargin};
      `}
  }
`;

export const SecondaryHeaderH1 = styled.h1`
  font-family: ${(props) =>
    props.fontChangeStyle ? "Accanthis-Reguler" : "Accanthis-Bold"};
  font-style: normal;
  // font-weight: ${(props) => (props.fontChangeStyle ? 500 : 700)};
  // font-size: ${(props) => (props.fontChangeStyle ? "35px" : "48px")};
  font-weight: 500;
  font-size: 34px;
  line-height: 51px;
  letter-spacing: -0.01em;
  color: ${(props) => (props.colorChange ? "#fff" : "#331B3B")} !important ;
  margin: ${(props) => (props.margin ? props.margin : "0 0 2rem 0")};
  @media (max-width: 1024px) {
    // text-align:center;
    text-align: left;
  }
  > span {
    display: block;
    font-family: "Accanthis-Regular";
    font-style: normal;
    font-weight: 400;
    ${(props) =>
      props.spanMargin &&
      css`
        margin: ${props.spanMargin};
      `}
    ${(props) =>
      props.spanStyle &&
      css`
        font-size: 30px;
      `}
  }
  @media (max-width: 768px) {
    font-size: 26px !important;
    line-height: 36px;
    > span {
      display: block;
      font-family: "Accanthis-Regular";
      font-style: normal;
      font-weight: 400;
      ${(props) =>
        props.spanStyle &&
        css`
          font-size: 20px;
        `}
    }
  }
`;

export { SecondaryTitle };
