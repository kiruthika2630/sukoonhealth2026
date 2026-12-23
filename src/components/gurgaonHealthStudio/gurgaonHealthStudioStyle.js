import styled from "styled-components";
import {
  ParagraphText,
  PsychiatricContainer,
  TextCardWrapper,
  YogaContainer,
  YogaMainWrapper,
} from "../weeklyRoutine/weeklyRoutineStyle";
import { CommonSectionWrapper } from "../facilitiesCommon/facilitiesCommonStyle";
import FlowerBg from "../../images/gurgaonRoomandSuites/roomsuitesFlowerBg.png";

const GurgaonHealthStudioWrapper = styled(CommonSectionWrapper)`
  background: url(${FlowerBg}) no-repeat;
  background-position: right 78%;

  @media (max-width: 1024px) {
    background: none;
  }
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

const HealthMainWrapper = styled(YogaMainWrapper)`
  margin-left: -0.8rem;
  @media (max-width: 1024px) {
    margin: 0;
  }
  @media (max-width: 768px) {
    background-color: #fff;
  }
`;

const HealthFirstContainer = styled(YogaContainer)`
  width: 100%;
  margin: 4rem 0 2rem 10px;
  @media (max-width: 1024px) {
    width: 100%;
    margin: auto;
  }
  @media (max-width: 768px) {
    width: 100%;
    margin: 0;
  }
`;
const HealthSecondContainer = styled(PsychiatricContainer)`
  width: 100%;
  margin: 2rem 0;
  @media (max-width: 786px) {
    width: 100%;
    margin: auto;
  }
  @media (max-width: 768px) {
    width: 100%;
    margin: 0;
  }
`;

const HealthTextWrapper = styled(TextCardWrapper)`
  font-weight: 700;
  display: flex;
  flex-direction: column;
  justify-content: center;
  @media (max-width: 786px) {
    width: 100%;
  }
  @media (max-width: 768px) {
    width: 100%;
    > h2 {
      justify-content: start;
    }
  }
`;
const HealthSecondTextWrapper = styled(HealthTextWrapper)`
  @media (max-width: 786px) {
    width: 100%;
    margin-top: 2rem;
  }
`;
const HealthParagraphText = styled(ParagraphText)`
  font-size: 18px;
  text-align: justify;
  text-justify: distribute;
  text-align-last: left;
  word-spacing: -1px;
  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const HealthImageWrapper = styled.div`
  display: flex;
  gap: 10px;
`;
const HealthSubImageWrapper = styled.div`
  img {
    width: 390px;
    max-height: 490px;
  }
  @media (max-width: 768px) {
    img {
      max-width: 160px;
      max-height: 220px;
    }
  }
`;
const SuperSubImageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  // gap: 5px;
  justify-content: space-between;
  img {
    // width: 270px;
    object-fit: fill;
    width: 300px !important;
    height: 235px !important;
    max-width: 350px;
    max-height: 235px;
  }
  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    img {
      width: 130px;

      max-width: 160px;
      max-height: 108px;
    }
  }
`;
export {
  GurgaonHealthStudioWrapper,
  HealthFirstContainer,
  HealthImageWrapper,
  HealthMainWrapper,
  HealthParagraphText,
  HealthSecondContainer,
  HealthSecondTextWrapper,
  HealthTextWrapper,
  HealthSubImageWrapper,
  SuperSubImageWrapper,
};
