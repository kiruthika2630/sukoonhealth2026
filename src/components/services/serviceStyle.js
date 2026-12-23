import FacilitiesStyle from "../facilities/facilitiesStyle";
import styled from "styled-components";
import variables from "../../styles/variables";
import { FlexAlignJustifyCenterContainer } from "../../styles/commonStyle";

const { colors } = variables;
const ServiceWrapper = styled.div`
  width: 68%;
  @media (max-width: 768px) {
    padding: 1rem 1rem 0;
    width: 92%;
    height: ${(props) => (props.showMore ? "auto" : props.responsiveHeight)};
    overflow: hidden;
  }
`;
const ServiceImage = styled(FacilitiesStyle.FacilitiesImage)`
  height: 35rem;
  @media (max-width: 1150px) {
    display: block;
  }
`;

const ServiceContainerDescription = styled.div`
  font-family: "Lato-Regular";
  font-size: 20px;
  font-weight: 400;
  line-height: 30px;
  letter-spacing: 0em;
  color: #656565;
  margin: 0 0 0rem;
  a {
    text-decoration: underline;
    color: #13443e;
    font-weight: 700;
    &:hover {
      text-decoration: underline;
    }
    &:visited {
      color: #13443e;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 18px;
    line-height: 28px;
    margin: 0 0rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 18px;
    line-height: 28px;
    margin: 0 0rem;
  }
  @media (max-width: 768px) {
    width: 100%;
    font-size: 16px;
    line-height: 24px;
  }
`;
const ServiceDropPoint = styled.div`
  cursor: pointer;
  position: absolute;
  top: 5%;
  left: 5.5%;
  background: #fff;
  width: 50.61px;
  height: 50px;
  box-shadow: 0px 0px 6px rgba(0, 0, 0, 0.25);
  border-radius: 99px;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
`;
const ServiceDropContent = styled.div`
  // max-height: 18rem;
  background: #fff;
  box-shadow: 0px 0px 12px 0px #33333314;
  display: flex;
  font-family: Lato-Semibold;
  flex-direction: column;
  align-items: flex-start;
  padding: 4px 0;
  border-radius: 6px;
  @media (max-width: 768px) {
    padding: 0rem 0 0;
  }
`;
const ServiceDropSection = styled.div`
  cursor: pointer;
  width: ${(props) => (props.title === "outPatient" ? "92%" : "83.5%")};
  @media (max-width: 1199px) and (min-width: 992px) {
    width: ${(props) => (props.title === "outPatient" ? "92%" : "97%")};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    width: ${(props) => (props.title === "outPatient" ? "92%" : "97%")};
  }
`;
const ServiceDropList = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  @media (max-width: 768px) {
    flex-direction: row;
    margin: 0px 10px;
  }
`;
const ServiceDropListPointer = styled.div`
  width: 0;
  height: 0;
  border-left: 20px solid transparent;
  border-right: 20px solid transparent;
  margin-left: 10px;
  border-bottom: 15px solid #fff;
`;
const ServiceDropListTitle = styled.div`
  padding: 0 0 9px 24px;
  font-family: Lato-Semibold;
  width: 91%;
  font-size: 20px;
  color: #13443e;
`;
const ServiceDropListItem = styled.div`
  padding: ${(props) => (props.active ? "1.5rem 0.75rem" : "1.5rem 1rem")};
  background-color: ${(props) => (props.active ? "#F5F7F6" : "#fff")};
  margin: 0.35rem 0.5rem;
  border-left: ${(props) => (props.active ? "6px solid #13443E" : "none")};
  border-top-left-radius: ${(props) => (props.active ? "4px" : "0")};
  border-bottom-left-radius: ${(props) => (props.active ? "4px" : "0")};
  h5 {
    font-family: "Lato-Bold";
    font-size: 20px;
    font-weight: 700;
    line-height: 24px;
    letter-spacing: 0px;
    text-align: left;
    margin: 0;
    color: ${(props) => (props.active ? "#13443e" : "#272727")};
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: ${(props) =>
      props.active ? "1.25rem 1.5rem" : "1.25rem 1.05rem"};
    margin: 0 2px;
    h5 {
      font-size: 16px;
      line-height: 22px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 0 2px;
    padding-right: 2px;
    h5 {
      font-size: 16px;
      line-height: 22px;
    }
  }
  @media (max-width: 768px) {
    // padding: 0;
    height: 28px;
    background-color: #fff;
    border-left: none;
    border-radius: 0;
    margin: 0;
    position: relative;
    // max-width: 190px;
    width: max-content;
    padding: 0 10px;
    // border-bottom: ${(props) =>
      props.active ? "2px solid #13443e" : "2px solid transparent"};
    h5 {
      font-family: "Lato-Regular";
      font-weight: 600;
      font-size: 12px;
      line-height: 18px;
      color: ${(props) => (props.active ? "#13443e" : "#b4b4b4")};
      // width: 190px;
      padding: 0;
      text-align: center;
      margin: ${(props) => (props.cusMargin ? props.cusMargin : "0")};
    }
    ::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 4px;
      background-color: ${(props) => (props.active ? "#13443e" : "#fff")};
      border-radius: 2px;
      z-index: 0;
    }
  }
`;
const ServiceFacilitiesContainer = styled(FacilitiesStyle.FacilitiesContainer)`
  margin-bottom: -2px;
  // max-width: 1440px;
  @media (max-width: 1024px) {
    margin: auto;
  }
`;
const ServiceTextWrapper = styled.div`
  height: 100%;
  padding: 2rem 4rem;
  background: #f5f7f6;
  display: flex;
  flex-direction: column;
  @media (max-width: 1150px) {
    padding: 1rem;
  }
`;
const ServiceIconContainer = styled.div`
  margin-bottom: 1rem;
  background: #fff;
  box-shadow: 0px 0px 6px rgba(0, 0, 0, 0.25);
  border-radius: 99px;
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const ServiceSpanTitle = styled.span`
  font-family: Lato-Bold;
  font-size: 18px;
  line-height: 20px;
  letter-spacing: 0px;
  text-align: left;
  margin-bottom: 1rem;
`;
const ServiceSpanContent = styled.span`
  font-family: Lato-Regular;
  font-size: 16px;
  line-height: 31px;
  letter-spacing: 0.02em;
  text-align: left;
`;

const ServiceListContainer = styled.ul``;
const ServiceListContainerItem = styled.li`
  padding: 0 0 0 1rem;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  &:not(:last-child) {
    margin-bottom: 10px;
  }
  list-style: disc;
  // @media (max-width: 1199px) and (min-width: 992px) {
  //   align-items: center;
  // }
  // @media (max-width: 992px) and (min-width: 768px) {
  //   align-items: center;
  // }
  @media (max-width: 768px) {
    padding: 0 0 0 0.5rem;
  }
`;
const ServiceListDot = styled.div`
  > div {
    height: 8px;
    width: 8px;
    background: #656565;
    align-self: center;
    position: relative;
    top: 12px;
    border-radius: 50%;
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    div {
      top: 11px;
    }
  }
  @media (max-width: 768px) {
    > div {
      top: 8px;
    }
  }
`;
const ServiceListItemsWrapper = styled.div`
  margin: 1rem 0;
  display: flex;
  gap: 1rem;
  align-items: center;

  @media (max-width: 768px) {
    margin: 0rem 0;
  }
`;

const ServiceItemDot = styled.img`
  height: 16px;
  width: 16px;
`;
const ServiceItem = styled.span`
  font-family: Lato-Regular;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: -0.01em;
  text-align: justify;
  color: ${colors.facilitiesItem};
`;
const ServiceArrow = styled.div`
  height: 4rem;
  display: flex;
  align-items: center;
  position: relative;
`;
const ServiceArrowLeft = styled.span`
  margin-right: 1rem;
  border: 2px solid rgba(0, 0, 0, 0.33);
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const SliderSingleArrow = styled.span``;
const ServiceArrowLeftContainer = styled.span`
  position: absolute;
  left: 3rem;
  display: flex;
  align-items: center;
`;
const ServiceArrowRightContainer = styled.span`
  position: absolute;
  right: 3rem;
  display: flex;
  align-items: center;
`;
const ServiceArrowRight = styled.span`
  margin-left: 1rem;
  border: 2px solid rgba(0, 0, 0, 0.33);
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const CarouselContainer = styled.div`
  width: 90%;
  margin: 2rem auto;
`;
const ButtonContainer = styled.div`
  display: flex;
  justify-content: ${(props) =>
    props.justify ? props.justify : "space-between"};
`;
const ArrowWrapper = styled(FlexAlignJustifyCenterContainer)`
  cursor: pointer;
  border: 2px solid ${variables.colors.dark};
  border-radius: 50%;
  width: 35px;
  height: 34px;
  @media (max-width: 1024px) {
    width: 25px;
    height: 24px;
  }
`;
const InsideWrapper = styled.div`
  display: flex;
  align-items: center;
  > p {
    font-family: "Lato-Regular";
    font-weight: 400;
    font-size: 16px;
    line-height: 22px;
    margin: 0.5rem;
    cursor: pointer;
    &:hover {
      color: ${colors.primary};
    }
    @media (max-width: 1024px) {
      font-size: 10px;
    }
  }
`;
const ServiceDescription = styled.p`
  font-family: "Lato-Regular";
  font-size: 24px;
  font-weight: 400;
  line-height: 36px;
  letter-spacing: 0em;
  margin: 0.75rem 0;
  color: #656565;
  &:not(:first-child) {
    margin-top: 0rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 22px;
    line-height: 32px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 22px;
    line-height: 32px;
  }
  @media (max-width: 768px) {
    width: 100%;
    font-size: 18px;
    line-height: 28px;
  }
  a {
    text-decoration: underline;
    color: #13443e;
    font-weight: 700;
    &:hover {
      text-decoration: underline;
    }
    &:visited {
      color: #13443e;
    }
  }
`;
const ServiceMainText = styled(ServiceTextWrapper)`
  > p {
    font-size: 16px;
    font-family: Lato-Regular;
    font-weight: 400;
    line-height: 35px;
    @media (max-width: 1024px) {
      font-size: 14px;
    }
  }
`;
const ServiceMainTextWrapper = styled(ServiceItem)`
  font-size: 16px;
  line-height: 35px;
  @media (max-width: 1024px) {
    font-size: 14px;
  }
`;
const ServiceNewWrapper = styled.div`
  display: flex;
  flex-direction: row;
  padding: 3.75rem 5rem 3.75rem;
  justify-content: space-between;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 40px 50px 40px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 40px 50px 40px;
  }
  @media (max-width: 768px) {
    padding: 1.25rem 0;
  }
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;
const ServiceBannerWrapper = styled.div`
  position: relative;
  height: 600px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  background: #1a1a1a;

  .service-banner-picture,
  .service-banner-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .service-banner-img {
    object-fit: cover;
    object-position: bottom;
    display: block;
  }

  h3 {
    position: relative;
    z-index: 1;
    font-family: "Lucida-Semibold";
    font-size: 50px;
    font-weight: 700;
    line-height: 60px;
    letter-spacing: 0em;
    text-align: left;
    color: #ffffff;
    margin: 0 5rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    height: 31rem;
    h3 {
      font-size: 44px;
      line-height: 56px;
      margin: 0 50px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    height: 31rem;
    h3 {
      font-size: 44px;
      line-height: 56px;
      margin: 0 50px;
    }
  }
  @media (max-width: 768px) {
    height: 416px;
    h3 {
      font-size: 28px;
      line-height: 36px;
      margin: 0 1rem;
      width: 75%;
    }
  }
`;
const ServicePICUWrapper = styled.section`
  padding: 3.625rem 5rem 1.875rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2.375rem 0px 1.25rem 50px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2.375rem 0px 1.25rem 50px;
  }
  @media (max-width: 768px) {
    padding: 1.75rem 1rem 0rem;
  }
`;
const ServicePICUContentWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 1rem 11rem;
  padding: 1.25rem 0 0.5rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 24px 0px 0px;
    grid-gap: 1rem 11rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 24px 0px 0px;
    grid-gap: 3rem 11rem;
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
const ServicePICUImageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  img {
    width: 80px;
    padding: 1rem 0;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: 0em;
    margin: 0;
    color: #484848;
    padding: 1rem 0;
    // border-top: 1px solid #e4e4e4;
    // width: 70%;
  }
  p::before {
    content: "";
    display: block;
    width: 220px;
    border-top: 1px solid #e4e4e4;
    margin: 0 0 1rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    max-width: 205px;
    max-height: 145px;
    img {
      width: 54px;
      height: 54px;
      padding: 1rem 0.75rem;
    }
    p {
      font-size: 20px;
      line-height: 28px;
      width: 100%;
    }
    p::before {
      width: 190px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    max-width: 205px;
    max-height: 145px;
    img {
      width: 54px;
      height: 54px;
      padding: 1rem 0.75rem;
    }
    p {
      font-size: 20px;
      line-height: 28px;
      width: 100%;
    }
    p::before {
      width: 140px;
    }
  }
  @media (max-width: 768px) {
    p {
      font-size: 16px;
      line-height: 22px;
      width: 100%;
      border: none;
      padding: 0 0 1rem;
    }
    p::before {
      content: "";
      display: block;
      width: 110px;
      border-top: 1px solid #e4e4e4;
      margin: 0 0 1rem;
    }
  }
`;
const ServiceMenuContainer = styled.div`
  width: 32%;
  margin: 0 0.65rem 0 0;
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 0 0.95rem 0 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 0 0.95rem 0 0;
  }
  @media (max-width: 768px) {
    overflow-x scroll;
    overflow-y: hidden;
    border-bottom: 2px solid #d9d9d9;
    width: 100%;
    scrollbar-width: none !important;
    // position: relative;
    // ::after {
    //   content: '';
    //   position: absolute;
    //   bottom: 0;
    //   left: 0;
    //   width: 100%;
    //   height: 2px;
    //   background-color: #d9d9d9;
    // }
  }
`;
const OurApproachWrapper = styled.section`
  background-color: #f5f7f6;
  @media screen and (max-width: 768px) {
    padding: 1.25rem 0 2rem;
  }
`;
const OurApproachMainContainer = styled.div`
  display: flex;
  padding: 3.75rem 5rem 3.57rem;
  position: relative;
  justify-content: space-between;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 40px 50px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 40px 50px;
  }
  @media (max-width: 768px) {
    flex-direction: column;
    padding: 0 1rem;
  }
`;
const OurApproachTitleWrapper = styled.div`
  z-index: 1;
  div {
    width: 50%;
  }
  @media (max-width: 768px) {
    div {
      width: 100%;
      margin: 0.75rem 0 0;
    }
  }
`;
const OurApproachContentWrapper = styled.div`
  &:before {
    content: "";
    display: block;
    border-top: 1px solid #d6d6d6;
    margin: 0px 0 20px;
    width: 132px;
  }
  &:after {
    content: "";
    display: block;
    border-bottom: 1px solid #d6d6d6;
    margin: 0px;
    width: 132px;
  }
  h5 {
    font-family: "Lato-Regular";
    font-size: 36px;
    font-weight: 600;
    line-height: 44px;
    letter-spacing: 0em;
    margin: 1rem 0 0.5rem;
    color: #484848;
    span {
      padding: 0 0.75rem;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0;
    margin: 0;
    &:before {
      content: "";
      display: block;
      border-top: 1px solid #d6d6d6;
      margin: 0px 0 20px;
      width: 132px;
    }
    &:after {
      content: "";
      display: block;
      border-bottom: 1px solid #d6d6d6;
      margin: 0px;
      width: 132px;
    }
    h5 {
      font-size: 32px;
      line-height: 42px;
      span {
        padding: 0 0.15rem;
      }
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0;
    margin: 0;
    &:before {
      content: "";
      display: block;
      border-top: 1px solid #d6d6d6;
      border-bottom: 1px solid #d6d6d6;
      margin: 0px 0 20px;
      width: 132px;
    }
    &:after {
      content: "";
      display: block;
      border-bottom: 1px solid #d6d6d6;
      margin: 0px;
      width: 132px;
    }
    h5 {
      font-size: 32px;
      line-height: 42px;
      span {
        padding: 0 0.15rem;
      }
    }
  }
  @media (max-width: 768px) {
    h5 {
      font-size: 24px;
      line-height: 32px;
      margin: 0 0 0.5rem;
      span {
        padding: 0 0.25rem;
      }
    }
  }
`;
const OurApproachList = styled.ul`
  padding: 0 0 0 2.5rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 6px 0 10px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 6px 0 10px;
  }

  @media (max-width: 768px) {
    padding: 0 0 0 1.5rem;
  }
`;
const OurApproachListWrapper = styled.li`
  list-style: disc;
  font-family: "Lato-Regular";
  font-size: 20px;
  font-weight: 400;
  line-height: 30px;
  letter-spacing: 0em;
  padding: 0rem 0;
  list-style: none;
  color: rgba(101, 101, 101, 1);
  position: relative;
  &::before {
    content: "";
    position: absolute;
    top: 10px;
    left: -20px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #656565;
    @media screen and (max-width: 768px) {
      top: 8px;
    }
  }
  &:not(:last-child) {
    margin-bottom: 10px;
  }
  a {
    text-decoration: underline;
    color: #13443e;
    font-weight: 700;
    &:hover {
      text-decoration: underline;
    }
    &:visited {
      color: #13443e;
    }
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    font-size: 18px;
    line-height: 28px;
  }
  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 24px;
  }
`;
const OurApproachMainWrapper = styled.div`
  width: ${(props) => (props.title === "rehabilitation" ? "72%" : "69%")};
  height: auto;
  overflow-y: ${(props) =>
    props.title === "rehabilitation" ? "auto" : "hidden"};
  @media (max-width: 1199px) and (min-width: 992px) {
    height: auto;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    height: auto;
  }
  @media (max-width: 768px) {
    width: 100%;
    height: auto;
    padding: 0 0rem;
    overflow: hidden;
  }
`;
const PICUResponsiveWrapper = styled(ServicePICUContentWrapper)`
  display: none;
  @media (max-width: 768px) {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    padding: 1rem 0;
    grid-gap: 1rem;
  }
`;
const PICUShowMore = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: flex;
    justify-content: center;
    border-top: 0.75px solid #ececec;
    margin-top: 1rem !important;
    button {
      font-family: "Lato-Regular";
      font-size: 14px;
      font-weight: 400;
      line-height: 22px;
      letter-spacing: 0em;
      color: #484848;
      background-color: #fff;
      border: none;
      padding: 0.75rem 0;
    }
    span {
      width: 12px;
      padding: 0 0.5rem;
    }
  }
`;
const OurEvidenceMainWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-gap: 1rem;
  margin: 2rem 0;
  @media (max-width: 1300px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;
const OurEvidenceTextWrapper = styled.div`
  position: absolute;
  bottom: 4px;
  background: linear-gradient(
    320.37deg,
    rgba(0, 0, 0, 0.68) 42.96%,
    rgba(0, 0, 0, 0) 71.59%
  );
  width: 100%;
  h5 {
    font-family: "Lato-Regular";
    font-size: 32px;
    font-weight: 600;
    line-height: 42px;
    letter-spacing: 0em;
    color: #fff;
    margin: 1.25rem;
  }
  @media (max-width: 768px) {
    h5 {
      font-size: 22px;
      line-height: 32px;
    }
  }
`;
const OurEvidentTextBg = styled.div`
  width: 303px;
  height: 68px;
  background: linear-gradient(
    320.37deg,
    rgba(0, 0, 0, 0.68) 42.96%,
    rgba(0, 0, 0, 0) 71.59%
  );
  position: absolute;
  bottom: 4px;
`;
const OurEvidenceWrapper = styled.div`
  position: relative;
  width: fit-content;
`;
const OurEvidenceImageWrapper = styled.img`
  @media (max-width: 768px) {
    display: none;
  }
`;
const OurEvidenceResponsiveWrapper = styled.img`
  display: none;
  @media (max-width: 768px) {
    display: block;
  }
`;
const OurApproachBgImg = styled.img`
  position: absolute;
  left: -9.5%;
  @media (max-width: 1199px) and (min-width: 992px) {
    left: 11.5%;
    display: none;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    left: 11.5%;
    display: none;
  }
  @media (max-width: 1024px) {
    display: none;
  }
`;
const OurApproachRehabilition = styled.p`
  font-family: "Lato-Regular";
  font-size: 28px;
  font-weight: 400;
  line-height: 46px;
  letter-spacing: 0em;
  margin: 0 0 3.25rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 20px;
    line-height: 36px;
    margin: 0 0 1rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 20px;
    line-height: 36px;
    margin: 0 0 1rem;
  }
  @media (max-width: 768px) {
    font-size: 18px;
    line-height: 28px;
    margin: 0 0 1rem;
  }
`;
const OurApproachBtn = styled(PICUShowMore)`
  margin: 0 0 1.25rem;
  button {
    background-color: #f5f7f6;
  }
`;
const ServiceContentBtn = styled(PICUShowMore)`
  margin: 0 1.25rem;
`;
const ResponsiveFlowerBg = styled.img`
  display: none;
  @media (max-width: 1199px) and (min-width: 992px) {
    position: absolute;
    left: 0;
    display: block;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    position: absolute;
    left: 0;
    display: block;
  }
`;
const ServiceWebTabWrapper = styled.div`
  .service-tab {
    font-size: 20px;
    line-height: 24px;
    @media screen and (max-width: 1199px) {
      font-size: 18px;
      line-height: 24px;
    }
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
const ServiceMobileTabWrapper = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: block;
    a {
      font-size: 12px;
      line-height: 18px;
    }
  }
`;
const BookAppointmentBtnWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin: 32px 0 0 -32px;
  a {
    button {
      font-size: 20px;
      line-height: 24px;
      padding: 0.563rem 1.125rem;
      @media screen and (max-width: 1199px) {
        font-size: 18px;
        line-height: 20px;
        padding: 0.7rem 1.125rem;
      }
      @media screen and (max-width: 768px) {
        font-size: 16px;
        line-height: 20px;
        padding: 0.563rem 1.125rem;
      }
      &:hover {
        color: #fff;
        background-color: #13443e;
        box-shadow: 0 0 11px rgba(33, 33, 33, 0.6);
      }
    }
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
const BookAppointmentRespBtnWrapper = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: block;
    margin-top: 0.5rem;
    a {
      width: 95%;
      margin: 0 auto;
      display: flex;
      button {
        width: 100%;
        padding: 0;
        height: 44px;
        font-size: 16px;
        line-height: 20px;
        &:hover {
          color: #fff;
          background-color: #13443e;
          box-shadow: 0 0 11px rgba(33, 33, 33, 0.6);
        }
      }
    }
  }
`;

const ServicesFaq = styled.div`
  padding: 0rem 0;
  &.outpatient {
    margin: ${(props) =>
      props.faqArrayProp && props.faqArrayProp ? "3.5rem 0 0" : "0rem 0 0"};
  }
  @media screen and (max-width: 1199px) {
    padding: margin: ${(props) =>
      props.faqArrayProp && props.faqArrayProp ? "1rem 0 0" : "0rem 0 0"};;
    &.outpatient {      
      margin: ${(props) =>
      props.faqArrayProp && props.faqArrayProp ? "1.5rem 0 0" : "0rem 0 0"};
    }
  }
  @media screen and (max-width: 768px) {
    padding: margin: ${(props) =>
      props.faqArrayProp && props.faqArrayProp ? "1rem 0 0.5rem" : "0rem 0 0"};
    &.outpatient {
      margin: ${(props) =>
      props.faqArrayProp && props.faqArrayProp ? "0.875rem 0 0" : "0rem 0 0"};
    }
  }
`;

const ServiceTestimonial = styled.div`
  padding: 1rem 0 3rem;
  @media screen and (max-width: 1199px) {
    padding: 0rem 0rem;
  }
  @media screen and (max-width: 768px) {
    padding: 1rem 0rem 0rem;
  }
`;

const ServiceForm = styled.div`
  @media screen and (max-width: 1199px) {
    margin: 1rem 0rem 0rem;
  }
`;
export {
  ServiceArrow,
  SliderSingleArrow,
  ServiceArrowLeft,
  ServiceArrowRight,
  ServiceSpanContent,
  ServiceIconContainer,
  ServiceFacilitiesContainer,
  ServiceWrapper,
  ServiceTextWrapper,
  ServiceListItemsWrapper,
  ServiceItemDot,
  ServiceDropList,
  ServiceSpanTitle,
  ServiceDropListItem,
  ServiceDropPoint,
  ServiceItem,
  ServiceDropContent,
  ServiceDropListTitle,
  ServiceDropListPointer,
  ServiceContainerDescription,
  ServiceDropSection,
  ServiceListContainerItem,
  ServiceListDot,
  ServiceImage,
  ServiceArrowRightContainer,
  ServiceArrowLeftContainer,
  ServiceListContainer,
  CarouselContainer,
  ButtonContainer,
  ArrowWrapper,
  InsideWrapper,
  ServiceDescription,
  ServiceMainText,
  ServiceMainTextWrapper,
  ServiceNewWrapper,
  ServiceBannerWrapper,
  ServicePICUWrapper,
  ServicePICUContentWrapper,
  ServicePICUImageWrapper,
  ServiceMenuContainer,
  OurApproachWrapper,
  OurApproachTitleWrapper,
  OurApproachMainContainer,
  OurApproachContentWrapper,
  OurApproachListWrapper,
  OurApproachMainWrapper,
  OurApproachList,
  PICUResponsiveWrapper,
  PICUShowMore,
  OurEvidenceWrapper,
  OurEvidenceMainWrapper,
  OurEvidenceTextWrapper,
  OurEvidentTextBg,
  OurEvidenceImageWrapper,
  OurEvidenceResponsiveWrapper,
  OurApproachBgImg,
  OurApproachRehabilition,
  OurApproachBtn,
  ServiceContentBtn,
  ResponsiveFlowerBg,
  ServiceWebTabWrapper,
  ServiceMobileTabWrapper,
  BookAppointmentBtnWrapper,
  BookAppointmentRespBtnWrapper,
  ServicesFaq,
  ServiceTestimonial,
  ServiceForm,
};
