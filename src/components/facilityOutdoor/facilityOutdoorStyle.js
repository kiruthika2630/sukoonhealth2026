import styled, { css } from "styled-components";
import { WhatWeDoSectionWrapper } from "../whatWeDoSection/whatWeDoSectionStyle";
import { FacilitiesServiceHeaderText } from "../facilitiesServices/facilitiesServiceStyle";
import { DelhiHeaderWrapper } from "../facilitiesCommon/facilitiesCommonStyle";
import variables from "../../styles/variables";

const { colors } = variables;

const OutDoorSectionWrapper = styled(WhatWeDoSectionWrapper)`
  display: flex;
  justify-content: center;
  margin-left: 0;
  padding: 1rem 0;
  @media (max-width: 1024px) {
    background: #edf0ee;
    ${(props) =>
      props.responsiveMargin &&
      `
    margin:  0;
    `}
  }
`;
const OutDoorHeaderText = styled(FacilitiesServiceHeaderText)`
  text-align: center;
`;

const OutDoorHeaderWrapper = styled(DelhiHeaderWrapper)`
  width: 100%;
  margin: 1.5rem 2rem;
  @media (max-width: 450px) {
    margin: 1.5rem 0;
  }
`;
const ImageMainWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  column-gap: 15px;
  @media (max-width: 1024px) {
    flex-direction: column;
    img {
      max-width: 458px;
      max-height: 275px;
    }
  }
  @media (max-width: 768px) {
    align-items: center;
    img {
      max-width: 300px;
      max-height: 138px;
    }
  }
  @media (max-width: 450px) {
    width: ${(props) =>
      props.responsiveWidth ? props.responsiveWidth : "95%"};
    margin: 0 auto;
  }
`;
const SubImageWrapper = styled.div`
  ${(props) =>
    props.firstImg
      ? css`
          max-width: 800px;
        `
      : css`
          max-width: 385px;
        `}

  padding: 0 0.75rem 1rem 0;
  position: relative;
  img {
    border-radius: 1rem;
  }
  @media (max-width: 768px) {
    padding: 0 0 1rem 0;
  }
  @media (max-width: 450px) {
    height: 210px;
    width: 90%;
  }
`;
const OutdoorContentWrapper = styled.div`
  color: ${colors.light};
  position: absolute;
  bottom: 10%;
  padding-left: 1.5rem;
  padding-right: 1.5rem;

  a {
    color: darkturquoise;
  }
  > h5 {
    font-family: "Lato-Regular";
    font-size: 28px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: 0px;
    text-align: left;
    margin: 0;
  }
  > p {
    font-family: "Lato-Regular";
    font-size: 14px;
    font-weight: 500;
    line-height: 25px;
    letter-spacing: 0.055em;
    text-align: justify;
    text-transform: capitalize;
    margin-bottom: 0;
  }
  @media (max-width: 768px) {
    padding-left: 0.5rem;
    max-height: 200px;
    overflow-y: scroll;
    > h5 {
      font-size: 14px;
    }
    > p {
      font-size: 10px;
    }
  }
`;
const OutDoorImageWeb = styled.div`
  > img {
    width: 100%;
  }
  @media (max-width: 1024px) and (min-width: 800px) {
    > img {
      max-width: 100%;
      width: 100%;
    }
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
const OutDoorImageMobile = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: block;
    > img {
      width: 100%;
      max-width: 100%;
      height: 200px;
    }
  }
  @media (max-width: 450px) {
    img {
      // height: 240px;
      max-height: 250px;
    }
  }
`;

export {
  ImageMainWrapper,
  OutdoorContentWrapper,
  OutDoorHeaderWrapper,
  OutDoorSectionWrapper,
  OutDoorHeaderText,
  OutDoorImageMobile,
  OutDoorImageWeb,
  SubImageWrapper,
};
