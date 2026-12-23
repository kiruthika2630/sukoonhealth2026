import styled from "styled-components";

const DailyRoutineTitleFlexWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  position: relative;
  z-index: 1;
  @media screen and (max-width: 992px) {
    margin-bottom: 1.5rem;
  }
  img {
    @media screen and (max-width: 992px) {
      position: absolute;
      right: -90px;
      top: 5px;
      width: 100%;
      z-index: -1;
      max-width: 223px;
      rotate: 21.27deg;
      overflow: hidden;
      white-space: nowrap;
    }
  }
`;

const DailyRoutineSection = styled.section`
  padding: ${({ disorderPage }) => (disorderPage ? "0 0 0rem" : "0 0 2rem")};
  @media screen and (max-width: 1199px) {
    padding: ${({ disorderPage }) => (disorderPage ? "0 0 0rem" : "0 0 2rem")};
  }
  @media (max-width: 768px) {
    padding: 0;
  }
`;

const DailyRoutineWebWrapper = styled.div`
  @media (max-width: 1273px) {
    display: ${({ disorderPage }) => (disorderPage ? "block" : "none")};
  }
  @media screen and (max-width: 992px) {
    display: none;
  }
`;
const DailyRoutineMobWrapper = styled.div`
  display: none;
  @media (max-width: 1273px) {
    display: ${({ disorderPage }) => (disorderPage ? "none" : "block")};
    padding: 0 0rem;
  }
  @media screen and (max-width: 992px) {
    display: block;
  }
`;
const DailyResponsiveContentWrapper = styled.div`
  width: 88%;
  margin: 0 0 0.75rem 0.75rem;
  text-align: left;
`;
const DailyIndexResponsive = styled.h3`
  font-family: "Lato-Regular";
  font-size: 10px;
  font-weight: 400;
  line-height: 12px;
  letter-spacing: 0em;
  text-align: left;
  color: #13443e;
  border: 1px solid #13443e;
  border-radius: 50%;
  height: 24px;
  width: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f0f7f4;
  margin: 0.15rem 0 0;
  ${(props) =>
    !props.lastIndex &&
    `
    &::after {
      content: "";
      position: absolute;
      top: 30px;
      width: 1px;
      height: 100%;
      border-left: 1px dashed #13443e;
    }
  `}
`;
const DailyContentMainWrapper = styled.div`
  display: flex;
  align-items: start;
  position: relative;
  z-index: 1;
`;
const DailyShowMoreButton = styled.button`
  font-family: "Lato-Regular";
  font-size: 18px;
  font-weight: 500;
  line-height: 28px;
  letter-spacing: 0em;
  text-align: left;
  color: #272727;
  border: none;
  background-color: #fff;
  gap: 10px;
`;
const ButtonWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin: 1.25rem 0 0px;
  span {
    margin: 0 0.625rem;
    width: 24px;
    height: 24px;
    img {
      width: 100%;
      height: 100%;
      position: relative;
      top: 0px;
      &.downArrow {
        rotate: 180deg;
      }
    }
    @media screen and (max-width: 600px) {
      margin: 0.15rem 0 0;
    }
  }
  @media screen and (max-width: 600px) {
    margin: 0.75rem 0 0px;
  }
`;
const DailyRoutineWebTitle = styled.div`
  display: ${(props) => (props.disorderPage ? "flex" : "block")};
  justify-content: space-between;
  padding: ${(props) => (props.disorderPage ? "0 0rem 0rem" : "0 0rem 1.5rem")};
  @media screen and (max-width: 1440px) {
    padding: ${(props) =>
      props.disorderPage ? "0 0rem 0rem 5rem" : "0 0 1.5rem"};
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: ${(props) =>
      props.disorderPage ? "0 3.125rem 1rem 3.125rem" : "0 3rem 0rem"};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: ${(props) =>
      props.disorderPage ? "0 3.125rem 1rem 3.125rem" : "0 3rem 0rem"};
  }
  @media (max-width: 768px) {
    padding: 0;
  }
`;
const DailyRoutineLayoutWrapper = styled.div`
  background-color: #f0f7f4;
  border: 1px solid #f5f7f6;
  padding: ${({ disorderPage }) =>
    disorderPage ? "2rem 0 3.5rem 0rem" : "4.0625rem 0 4.0625rem 0rem"};
  box-shadow: 0px 0px 14px 0px #0000001a;
  height: 550px;
  overflow: ${({ disorderPage }) => (disorderPage ? "hidden" : "unset")};
  @media screen and (max-width: 1440px) {
    padding-left: ${(props) => (props.disorderPage ? "5rem" : "0rem")};
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: ${({ disorderPage }) =>
      disorderPage ? "3rem 0 3rem 3rem" : "4.0625rem 0 4.0625rem 3rem"};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: ${({ disorderPage }) =>
      disorderPage ? "3rem 0 3rem 3rem" : "4.0625rem 0 4.0625rem 3rem"};
  }
`;
const DailyLineWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`;
const DailyLineImageWrapper = styled.div`
  margin: -3.25rem 0 0;
`;
const ProgressBarContainer = styled.div`
  position: relative;
  width: ${(props) => (props.disorderPage ? "85%" : "72%")};
  margin: 65px 0;
  display: flex;
  transition: transform 0.5s ease-in-out;
  height: 400px;
`;

const Step = styled.div`
  position: absolute;
  width: 50px;
  height: ${(props) => (props.isUpLine ? "240px" : "235px")};
  background: ${(props) => `url(${props.image})`} no-repeat;
  background-size: contain;
  top: ${(props) => (props.isUpLine ? "-48px" : "150px")};
  left: ${(props) =>
    `calc(${
      props.index * (100 / (props.steps - (props.disorderPage ? 0.75 : 1)))
    }%)`};
  z-index: 1;
`;
const Line = styled.div`
  position: absolute;
  width: 136%;
  height: 1.5px;
  background-color: #13443e;
  top: 170px;
  left: 25px;
`;
const StepContainer = styled.div`
  width: 80%;
`;
const ContentTitle = styled.h5`
  font-family: "Lato-Bold";
  font-size: ${(props) => (props.treatmentPage ? "28px" : "24px")};
  font-weight: 600;
  font-style: SemiBold;
  line-height: ${(props) => (props.treatmentPage ? "34px" : "32px")};
  letter-spacing: 0px;
  color: #484848;
  margin: 0;
  @media (max-width: 1273px) {
    font-size: ${(props) => (props.treatmentPage ? "18px" : "20px")};
    line-height: ${(props) => (props.treatmentPage ? "28px" : "24px")};
  }
  @media screen and (max-width: 1199px) {
    font-size: ${(props) => (props.disorderPage ? "24px" : "20px")};
    line-height: ${(props) => (props.disorderPage ? "32px" : "24px")};
  }
  @media (max-width: 768px) {
    font-size: ${(props) => (props.treatmentPage ? "18px" : "20px")};
    line-height: ${(props) => (props.treatmentPage ? "28px" : "24px")};
  }
  @media (max-width: 375px) {
    font-size: 16px;
    line-height: 22px;
  }
`;

const TreatmentPhase = styled.span`
  font-family: "Lato-Regular";
  font-weight: 400;
  font-style: Regular;
  font-size: ${(props) => (props.disorderPage ? "24px" : "22px")};
  line-height: ${(props) => (props.disorderPage ? "36px" : "32px")};
  letter-spacing: 0px;
  color: #13443e;
  display: block;
  margin: 4px 0;
  @media (max-width: 1273px) {
    font-size: 16px;
    line-height: 24px;
  }
  @media screen and (max-width: 1199px) {
    font-size: ${(props) => (props.disorderPage ? "22px" : "20px")};
    line-height: ${(props) => (props.disorderPage ? "32px" : "24px")};
  }
  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 24px;
  }
  @media (max-width: 375px) {
    font-size: 14px;
    line-height: 22px;
  }
`;

const ContentDescription = styled.p`
  font-family: "Lato-Regular";
  font-weight: 400;
  font-style: Regular;
  font-size: ${(props) => (props.treatmentPage ? "14px" : "22px")};
  line-height: ${(props) => (props.treatmentPage ? "20px" : "38px")};
  letter-spacing: 0px;
  color: #656565;
  margin: 0;
  @media (max-width: 1273px) {
    font-size: ${(props) => (props.treatmentPage ? "14px" : "18px")};
    line-height: ${(props) => (props.treatmentPage ? "22px" : "28px")};
  }
  @media (max-width: 992px) {
    font-size: ${(props) => (props.treatmentPage ? "14px" : "18px")};
    line-height: ${(props) => (props.treatmentPage ? "22px" : "32px")};
  }
  @media screen and (max-width: 1199px) {
    font-size: ${(props) => (props.disorderPage ? "14px" : "20px")};
    line-height: ${(props) => (props.disorderPage ? "20px" : "24px")};
  }
  @media (max-width: 768px) {
    font-size: ${(props) => (props.treatmentPage ? "14px" : "18px")};
    line-height: ${(props) => (props.treatmentPage ? "22px" : "28px")};
  }
  @media (max-width: 375px) {
    font-size: ${(props) => (props.treatmentPage ? "12px" : "16px")};
    line-height: ${(props) => (props.treatmentPage ? "20px" : "30px")};
  }
`;

const ContentWrapper = styled.div`
  position: absolute;
  top: ${(props) => (props.isUpLine ? "-48px" : "210px")};
  left: ${(props) =>
    `calc(${
      props.index * (100 / (props.steps - (props.disorderPage ? 0.75 : 1))) + 4
    }%)`};
  width: ${(props) => (props.cusWidth ? props.cusWidth : "34%")};
`;
const DotWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 10px;
`;

const Dot = styled.div`
  width: ${(props) => (props.active ? "48px" : "30px")};
  height: 11px;
  margin: 0 5px;
  border-radius: 10px;
  background-color: ${(props) => (props.active ? "#13443E" : "#D9D9D9")};
`;
export {
  DailyRoutineTitleFlexWrapper,
  DailyRoutineSection,
  DailyRoutineWebWrapper,
  DailyRoutineMobWrapper,
  DailyResponsiveContentWrapper,
  DailyIndexResponsive,
  DailyContentMainWrapper,
  DailyShowMoreButton,
  ButtonWrapper,
  DailyRoutineWebTitle,
  DailyRoutineLayoutWrapper,
  DailyLineWrapper,
  DailyLineImageWrapper,
  ProgressBarContainer,
  Step,
  Line,
  StepContainer,
  ContentWrapper,
  ContentTitle,
  TreatmentPhase,
  ContentDescription,
  DotWrapper,
  Dot,
};
