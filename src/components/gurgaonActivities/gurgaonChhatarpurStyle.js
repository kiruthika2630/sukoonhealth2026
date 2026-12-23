import styled, { css } from "styled-components";
import {
  DefaultParagraphText,
  FlexAlignJustifyCenterContainer,
  FlexContainer,
} from "../../styles/commonStyle";
const OpdSectionWrapper = styled.div`
  padding: 2rem 5rem 20px;
  background-size: cover;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 1.5rem 2.5rem 2rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 1.5rem 2.5rem 2rem;
  }
  @media (max-width: 1024px) {
    padding: 1rem 1rem 0;
    margin-left: 0;
    position: relative;
    background: none;
  }
`;
const OpdGridSection = styled.div`
  margin: 2rem 0;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-column-gap: 1rem;
  min-height: 750px;
  position: relative;

  @media (max-width: 768px) {
    display: flex;
    position: relative;
    flex-direction: row;
    justify-content: space-between;
    width: 100%;
    min-height: 200px;
    overflow: scroll;
  }
`;
const OPDImageWrapper = styled.div`
  position: relative;
`;
const SingleGridSection = styled.div`
  background: ${(props) => (props.bg ? `url(${props.bg}) no-repeat` : "")};
  background-position: center;
  background-size: cover;
  margin: 1rem 0;
  cursor: pointer !important;
  @media (max-width: 768px) {
    width: 120px;
    height: 200px;
  }
`;
const SingleInnerSection = styled(FlexAlignJustifyCenterContainer)`
  font-family: "Lato-Bold";
  font-style: normal;
  font-weight: 700;
  font-size: 24px;
  line-height: 123.3%;
  text-align: center;
  letter-spacing: -0.01em;
  cursor: pointer;
  height: 100%;
  color: #ffffff;
  backdrop-filter: blur(4.5px);
  background: rgba(0, 0, 0, 0.2);
  @media (max-width: 768px) {
    width: inherit;
    font-size: 14px;
  }
`;
const ActiveOpdSection = styled.div`
  display: ${(props) => (props.bg ? "block" : "none")};
  position: fixed;
  width: 90%;
  top: 20%;
  bottom: 0;
  left: 5%;
  right: 0%;
  opacity: ${(props) => (props.active ? 1 : 0)};
  transition: ${(props) => (props.active ? "opacity 1s" : "opacity 0s")};
  overflow-x: hidden;
  overflow-y: scroll;
  z-index: 1;
  ${(props) => props.bg && css``}
`;
const ActiveOpdInnerSection = styled(FlexContainer)`
  justify-content: space-between;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(4.5px);
  padding: 2rem;
  height: 100%;
  box-sizing: border-box;

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    justify-content: space-evenly;
  }
`;
const ActiveOpdTextSection = styled.div`
  width: 40%;
  h3 {
    font-family: "Lato-Bold";
    font-style: normal;
    font-weight: 700;
    font-size: 32px;
    line-height: 123.3%;
    letter-spacing: -0.01em;
    color: #ffffff;
    margin: 1rem 0;
  }
  @media (max-width: 1024px) {
    width: 92%;
    padding: 0 0 0 0.5rem;
    h3 {
      font-size: 18px;
      line-height: 22px;
      letter-spacing: 0em;
      text-align: left;
      color: #272727;
    }
    p {
      font-family: "Lato-Regular";
      font-size: 14px;
      font-weight: 400;
      line-height: 24px;
      letter-spacing: 0em;
      a {
        color: rgb(19, 68, 62);
        text-decoration:underline;
        font-weight:700;
      }
    }
  }
`;
const ActiveOpdImageSection = styled.div`
  width: 100%;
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
  top: -30px;
  height: fit-content !important;
  width: fit-content !important;
  right: -30px;
  cursor: pointer;
`;
const ActiveOpdParagraphText = styled(DefaultParagraphText)`
  font-size: 18px;
  line-height: 239.3%;
  letter-spacing: 0.02em;
  color: #ffffff;

  @media (max-width: 768px) {
    font-size: 12px;
  }
`;
const OutpatientResponsiveWrapper = styled.div`
  display: none;
  @media (max-width: 1024px) {
    display: block;
    margin: 0 1rem;
    .slick-track {
      align-items: center;
    }
  }
  @media (max-width: 768px) {
    margin: 0;
  }
`;
const OutpatientCardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 1px 1px 16px 0px #00000012;
  border: 1px solid #ffffff;
  border-radius: 10px;
  min-height: 510px;
  img {
    width: -webkit-fill-available;
  }
  @media (max-width: 1024px) {
    margin: 10px 0;
    img {
      width: 100%;
      border-radius: 10px 10px 0 0;
    }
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
  OPDImageWrapper,
  OutpatientResponsiveWrapper,
  OutpatientCardWrapper,
};
