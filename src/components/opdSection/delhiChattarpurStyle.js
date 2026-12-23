import styled, { css } from "styled-components";
import {
  DefaultParagraphText,
  FlexAlignJustifyCenterContainer,
  FlexContainer,
} from "../../styles/commonStyle";

const OpdSectionWrapper = styled.div`
  margin: 0;
  // padding: 0 2rem;
  // margin-left: 1rem;
  @media (max-width: 1024px) {
    padding: 0;
    margin-left: 0;
    margin: 0;
  }
`;
const OpdGridSection = styled.div`
  margin: 1.8rem 0;
  display: grid;
  grid-template-columns: ${(props) =>
    props.gridPosition === "chhatarpur"
      ? "repeat(5, 1fr)"
      : props.gridPosition === "Bengaluru" || props.gridPosition === "Hyderabad"
      ? "repeat(8, 1fr)"
      : "repeat(7, 1fr)"};
  grid-column-gap: 1rem;
  grid-row-gap: 1rem;
  min-height: 520px;
  position: relative;
  overflow-x: scroll;
  scrollbar-width: none !important;
  @media (max-width: 1024px) {
    display: none;
    height: fit-content;
    flex-direction: column;
    justify-content: space-between;
  }
`;
const SingleGridSection = styled.div`
  background: ${(props) =>
    props.bg
      ? props.active
        ? props.backDrop
          ? `linear-gradient(27.04deg, rgba(0, 0, 0, 0.6) 40.4%, rgba(255, 255, 255, 0) 128.83%), url(${props.activeBg})`
          : `url(${props.activeBg})`
        : `url(${props.bg}) no-repeat`
      : ""};
  background-position: center;
  background-size: cover;
  min-width: ${(props) => (props.active ? "990px" : "205px")};
  max-width: ${(props) => (props.active ? "max-content" : "210px")};
`;
const SingleInnerSection = styled(FlexAlignJustifyCenterContainer)`
  font-family: "Lato-Regular";
  font-size: 32px;
  font-weight: 600;
  line-height: 42px;
  letter-spacing: 0em;
  text-align: center;
  cursor: pointer;
  height: 100%;
  color: #ffffff;
  // backdrop-filter: ${(props) => (props.active ? "blur(0)" : "blur(2.5px)")};
  background: ${(props) => (props.active ? "none" : "#00000066")};
  @media (max-width: 768px) {
    height: 51.999961853027344px;
    font-size: 14px;
  }
`;
const ActiveOpdSection = styled.div`
  // display: ${(props) => (props.bg ? "block" : "none")};
  // position: absolute;
  display: none;
  width: 67%;
  top: 0;
  bottom: 0;
  opacity: ${(props) => (props.active ? 1 : 0)};
  transition: ${(props) => (props.active ? "opacity 1s" : "opacity 0s")};
  // background: ${(props) => (props.bg ? `url(${props.bg}) no-repeat` : "")};

  ${(props) =>
    props.bg &&
    css`
      // margin: 6% 0 0 0;
    `}
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 79%;
  }
  @media (max-width: 992px) and (min-width: 768px) {
  }
  @media (max-width: 800px) {
    // margin: 3% 0 0 0;
  }
`;
const ActiveOpdInnerSection = styled(FlexContainer)`
  justify-content: space-between;
  padding: 2rem;
  height: 100%;
  box-sizing: border-box;

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    justify-content: space-evenly;
  }
`;
const ActiveOpdTextSection = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  h3 {
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 700;
    font-size: 32px;
    line-height: 42px;
    letter-spacing: 0em;
    color: #ffffff;
    margin: 1rem 0;
  }
  @media (max-width: 768px) {
    width: 100%;
    height: 70%;
    overflow-y: scroll;
    h3 {
      font-size: 14px;
    }
  }
`;
const ActiveOpdImageSection = styled.div`
  width: 13%;
  position: relative;
  > img {
    width: 100%;
    height: 100%;
  }
  @media (max-width: 768px) {
    width: 100%;
  }
`;
const CloseIcon = styled.img`
  position: absolute;
  top: 0;
  height: fit-content !important;
  width: fit-content !important;
  right: 0;
  cursor: pointer;
`;
const ActiveOpdParagraphText = styled(DefaultParagraphText)`
  font-size: 24px;
  font-weight: 400;
  line-height: 36px;
  letter-spacing: 0em;
  color: #ffffff;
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
    font-size: 20px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 20px;
  }
  @media (max-width: 768px) {
    font-size: 14px;
    line-height: 24px;
  }
`;
export {
  OpdSectionWrapper,
  OpdGridSection,
  SingleGridSection,
  SingleInnerSection,
  ActiveOpdSection,
  ActiveOpdImageSection,
  ActiveOpdInnerSection,
  ActiveOpdTextSection,
  ActiveOpdParagraphText,
  CloseIcon,
};
