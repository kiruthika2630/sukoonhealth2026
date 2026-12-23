import styled, { keyframes } from "styled-components";

const OurInfraSectionWrapper = styled.section`
  display: flex;
  flex-direction: column;
  @media (max-width: 1024px) {
    // display: none;
  }
`;
const TitleWrapper = styled.div`
  padding: 1rem 0 2.25rem;
  @media (max-width: 1600px) {
    padding: 1rem 5rem 2.25rem;
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    padding: 0rem 3.125rem 1.875rem;
  }
`;
const fadeIn = keyframes`
  0% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
`;
const OurInfraProgressWrapper = styled.div`
  background-image: ${(props) => `url(${props.bg})`};
  background-repeat: no-repeat;
  height: 764px;
  background-size: cover;
  display: flex;
  flex-direction: column;
  justify-content: end;
  padding: 0 3.375rem;
  animation: ${fadeIn} 0.5s ease-in-out forwards;
  transition: opacity 0.5s ease-in-out;

  &:before {
    content: ${(props) => `url(${props.bg})`} no-repeat;
    display: none;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    max-height: 520px;
    justify-content: start;
    padding: 2rem 3.375rem 0;
  }
  @media (max-width: 768px) {
    background-image: none;
  }
`;
const OurInfraContentWrapper = styled.div`
  margin: 0;
  width: 50%;
  &.step1 {
    margin: 0 2rem 0 0;
  }
  &.step2 {
    margin: 0rem 2.5rem;
  }
  &.step3 {
    width: 46%;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 60%;
  }
  a {
    color: #fff;
    &:visited {
      color: #fff;
    }
  }
  h2 {
    line-height: 44px;
  }
  p {
    line-height: 36px;
  }
`;
const ExploreTextWrapper = styled.div`
    
p {
    font-family: "Lato-Regular";
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    letter-spacing: 0em;
    color: #fff;
    border-left: 2px solid #fff;
    padding: 0 0.75rem 0 0.75rem;

  }
`;
const ProgressSectionWrapper = styled.div`
  margin: 100px auto 152px;
  max-width: 1440px;
  width: 97%;
  @media (max-width: 1199px) {
    margin: 120px auto 152px;
    width: 98%;
  }
  @media (max-width: 1110px) {
    margin: 1.5rem auto 9.5rem;
  }
`;

const ProgressBarWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 95%;
`;

const StepUI = styled.div`
  position: relative;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${(props) => (props.active ? "#13443E" : "#fff")};
  cursor: pointer;
  z-index: 0;
  border: ${(props) => (props.active ? "4px solid #fff" : "2px solid #fff")};
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 16px;
    height: 16px;
    border: ${(props) => (props.active ? "2px solid #fff" : "2px solid #fff")};
  }
`;

const Bar = styled.div`
  height: 4px;
  width: calc(100% / 4 - 20px);
  transition: width 0.3s ease-in-out;
  z-index: 1;
  border-top: 2px solid #fff;
  border-bottom: 2px solid #fff;
  border-radius: 1px;
`;
const ProgressContent = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

export const ProgressCountPara = styled.p`
  font-family: "Lato-Regular";
  font-size: 20px;
  font-weight: 400;
  line-height: 30px;
  letter-spacing: 0em;
  text-align: left;
  color: #fff;
  cursor: pointer;
  min-width: ${(props) => props.minWidth} !important;
  margin: 2rem 0;
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 16px;
    line-height: 28px;
  }
`;
const InfraMainContentWrapper = styled.div`
  display: flex;
  max-width: 1440px;
  margin: 0 auto;
  &.step0 {
    justify-content: start;
    min-height: 294px;
  }
  &.step1 {
    justify-content: center;
    min-height: 294px;
  }
  &.step2 {
    justify-content: end;
    min-height: 294px;
  }
  &.step3 {
    justify-content: end;
    min-height: 294px;
  }
  &.step4 {
    justify-content: end;
    min-height: 294px;
  }
`;

export {
  OurInfraSectionWrapper,
  TitleWrapper,
  OurInfraProgressWrapper,
  OurInfraContentWrapper,
  ExploreTextWrapper,
  ProgressSectionWrapper,
  ProgressBarWrapper,
  ProgressContent,
  StepUI,
  Bar,
  InfraMainContentWrapper,
};
