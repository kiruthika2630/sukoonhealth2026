import styled from "styled-components";

import { DefaultParagraphText } from "../../styles/commonStyle";
import FlowerImage from "../../images/homePage/insideSukoonFlower.png";

const InsideSukoonWrapper = styled.div`
  background-image: url(${FlowerImage});
  background-repeat: no-repeat;
  background-position: right top;
  padding: ${(props) =>
    props.paddingStyle ? props.paddingStyle : "3.75rem 5rem 2rem"};
  display: flex;
  @media (max-width: 1199px) {
    padding: 2.5rem 5rem 2rem;
  }
  align-items: center;
  @media (max-width: 1024px) {
    background: transparent;
  }

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    padding: ${(props) =>
      props.responsiveStyle ? props.responsiveStyle : "2rem 2rem"};
    h2 {
      text-align: left;
    }
  }
`;
const InsideSukoonImageWrapper = styled.div`
  z-index: 2;
`;
const InsideSukoonTextWrapper = styled.div`
  width: 48%;
  margin: 2rem 2.5rem;

  @media (max-width: 768px) {
    padding: 1.25rem 0 0 0;
    width: 100%;
    margin: 0;
  }
`;

const InsideSukoonParagraphText = styled(DefaultParagraphText)`
  line-height: 195.5%;
  text-align: justify;
  text-justify: distribute;
  text-align-last: left;
  word-spacing: -1px;
  font-size: 18px;
`;
const DashedCircleDiv = styled.div`
  height: 440px;
  width: 456.58758544921875px;
  border: ${(props) =>
    props.dotColor
      ? `2px dashed ${props.dotColor}`
      : "2px dashed rgba(0, 0, 0, 0.26)"};
  position: absolute;
  border-radius: 50%;
  z-index: 0;
  margin-top: 2rem;

  @media (max-width: 1024px) {
    display: none;
  }
`;
const VideoContainer = styled.iframe`
  height: 500px;
  width: 900px;
`;
const VideoMainContainer = styled.section`
  display: flex;
  justify-content: center;
  padding-bottom: 4rem;
`;
const InsideSukoonVideo = styled.div`
  position: absolute;
  z-index: 5;
  width: 90%;
  // right: 25%;
  padding: 1rem;
`;
const CloseIcon = styled.div`
  padding: 25px;
  display: flex;
  justify-content: end;
`;
const InsideSukoonMaxWidthWrapper = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    padding: ${(props) =>
      props.responsiveStyle ? props.responsiveStyle : "2rem 2rem"};
    h2 {
      text-align: left;
    }
  }
`;
export {
  InsideSukoonWrapper,
  InsideSukoonParagraphText,
  InsideSukoonImageWrapper,
  InsideSukoonTextWrapper,
  DashedCircleDiv,
  VideoContainer,
  VideoMainContainer,
  InsideSukoonVideo,
  CloseIcon,
  InsideSukoonMaxWidthWrapper,
};
