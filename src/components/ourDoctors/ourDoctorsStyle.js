import styled, { css } from "styled-components";

import {
  DefaultParagraphText,
  SectionWithFlowerBg,
} from "../../styles/commonStyle";

const OurDoctorsSectionWrapper = styled(SectionWithFlowerBg)`
  padding: 2rem 0rem 2rem 2.5rem;
  ${(props) =>
    props.removeBoldSubTitle &&
    css`
      > h1 {
        span {
          font-family: Accanthis-Regular;
        }
      }
    `}

  > div {
    text-align: center;
  }
  @media (max-width: 1024px) {
    background: transparent;
  }
  @media (max-width: 768px) {
    h2,
    p {
      text-align: left;
    }
    // padding: ${(props) =>
      props.paddingStyle ? props.paddingStyle : "2rem 2.5rem 2rem 2.5rem"} ;
    padding: 2rem 1rem;
  }
`;
const OurDoctorsSectionParagraphText = styled(DefaultParagraphText)`
  line-height: 257.3%;
  width: 73%;
  text-align: justify;
  text-justify: distribute;
  text-align-last: left;
  word-spacing: -1px;
  @media (max-width: 1024px) {
    text-align: center;
    width: 100%;
  }
`;

const DoctorCardsWrapper = styled.div`
  display: ${(props) => (props.forPage === "aboutPage" ? "grid" : "block")};
  grid-template-columns: repeat(4, 1fr);
  grid-gap: 2rem;
  margin: 1.5rem 0;
  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
  }
  // max-height: 65vh;

  ${(props) =>
    props.contentFlex &&
    css`
      max-height: 65vh;
    `}
`;
const SliderDivWrapper = styled.div`
  margin: 0 10px;
`;
export {
  OurDoctorsSectionWrapper,
  OurDoctorsSectionParagraphText,
  DoctorCardsWrapper,
  SliderDivWrapper,
};
