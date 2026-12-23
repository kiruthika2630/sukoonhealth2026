import styled from "styled-components";
import {
  DefaultParagraphText,
  FlexAlignCenterContainer,
  FlexAlignJustifyBetweenContainer,
  FlexAlignJustifyCenterContainer,
  FlexContainer,
} from "../../styles/commonStyle";
import { TabInnerSection, TabList } from "../tabs/tabsStyle";
import variables from "../../styles/variables";
import {
  TestmonialArrowDots,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialDotWrapper,
  TestmonialSliderArrow,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";

const ExperienceSectionWrapper = styled.section`
  // margin: 3rem 0 2rem;
  padding: 0 5rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0 2.5rem;
    margin: ${(props) =>
      props.title === "Chhatarpur" ? "2rem 0 1rem" : "3.5rem 0 1rem"};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0 1rem;
  }
  @media (max-width: 768px) {
    padding: 0;
    margin-left: 0;
    margin: 1.25rem 1rem 0;
  }
`;
const RoomSectionWrapper = styled.div`
  padding: 1rem;
  @media (max-width: 700px) {
    padding: 0;
  }
`;
const Title = styled.h3`
  font-family: "Lato-Bold";
  font-style: normal;
  font-weight: 600;
  font-size: 32px;
  line-height: 20px;
  color: #1e1e1e;
  mqargin: 1rem 0;
  @media (max-width: 768px) {
    font-size: 20px;
  }
`;
const ParagraphText = styled(DefaultParagraphText)`
  font-size: 19px;
  line-height: 156.3%;
  letter-spacing: 0.02em;
  color: #2d2d2d;
  text-align: justify;
  text-justify: distribute;
  text-align-last: left;
  word-spacing: -1px;
  @media (max-width: 768px) {
    font-size: 14px;
  }
`;
const DifferentRoomSection = styled(FlexAlignJustifyBetweenContainer)`
  align-items: flex-start;
  margin: 2rem 0;
  box-sizing: border-box;

  @media (max-width: 950px) {
    flex-direction: column-reverse;
  }
`;
const TabSection = styled.div`
  width: 50%;

  @media (max-width: 950px) {
    width: 100%;
    overflow: auto;
  }
`;
const ImageGridSection = styled.div`
  width: 94%;
  border-radius: 8px;
  margin: 2rem auto 0;

  @media (max-width: 1199px) and (min-width: 992px) {
    width: 96%;
    margin: 1rem auto 0;
  }
  @media (max-width: 950px) {
    width: 100%;
  }
  @media (max-width: 768px) {
    display: none;
    padding: 0;
    margin: 0 auto;
    justify-content: center;
  }
`;
const ImageContainer = styled.div`
  min-width: ${(props) => (props.width ? props.width : "50%")};
  > img {
    width: 100%;
    border-radius: 8px;
    height: 630px;
    margin: 32px 0 32px 0;
  }

  @media (max-width: 768px) {
    min-width: ${(props) =>
      props.responsiveWidth ? props.responsiveWidth : "47%"};
    height: 340px;
    img {
      height: 100%;
      object-fit: inherit;
    }
  }

  @media screen and (max-width: 450px) {
    height: fit-content;
    > img {
      height: 215px;
      object-fit: inherit;
    }
  }
`;
const TabsSection = styled(TabInnerSection)`
  margin: ${(props) =>
    props.carouselTab
      ? "2rem auto 0"
      : props.newDesign
      ? "2rem 3.75rem 0"
      : "0"};
  justify-content: space-between !important;
  width: 92.5%;
  border-bottom: 1px solid #d6d6d6;

  @media (max-width: 1199px) and (min-width: 992px) {
    width: 94%;
    margin: ${(props) =>
      props.carouselTab
        ? "1rem auto 0"
        : props.newDesign
        ? "2rem 3.75rem 0"
        : "0"};
    overflow-x: scroll;
    scrollbar-width: none !important;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    overflow-x: scroll;
  }

  @media (max-width: 768px) {
    min-width: auto;
    margin: 0.75rem 0;
    overflow-x: scroll;
    scrollbar-width: none !important;
  }
`;
const SingleTab = styled(TabList)`
  font-family: "Lato-Regular";
  font-weight: 400;
  font-size: 22px;
  line-height: 38px;
  letter-spacing: 0.5px;
  padding: ${(props) =>
    props.chhatarpurRooms ? "0.5rem 1rem 1rem" : "0.5rem 4rem 1rem"};
  color: ${(props) => (props.active ? "#272727" : "#8F8F8F")};
  cursor: pointer;
  border-bottom: ${(props) =>
    props.active ? "10px solid #37474F" : "10px solid #fff"};
  background: #fff;
  border-top: ${(props) => !props.active && "0px"};
  border-left: ${(props) => !props.active && "0px"};
  border-right: ${(props) => !props.active && "0px"};
  // border: ${(props) => !props.active && "0px"};
  border-radius: 0px;
  width: ${(props) => (props.chhatarpurRooms ? "fit-content" : "24%")};
  @media (max-width: 1199px) and (min-width: 992px) {
    min-width: ${(props) =>
      props.chhatarpurRooms
        ? props.minWidth
          ? props.minWidth
          : "fit-content"
        : "130px"};
    font-size: 18px;
    line-height: 22px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 18px;
    line-height: 22px;
    min-width: 340px;
  }
  @media (max-width: 768px) {
    font-size: 16px !important;
    padding: 0.1rem 0 !important;
    line-height: 20px;
    min-width: ${(props) =>
      props.chhatarpurRooms
        ? props.minWidth
          ? props.minWidth
          : "fit-content"
        : "130px"};
    border-bottom: ${(props) => (props.active ? "2px solid #37474F" : "0")};
    border-top: ${(props) => (props.carouselTab ? "0px" : "1px solid #dddddd")};
    border-left: ${(props) =>
      props.carouselTab ? "0px" : "1px solid #dddddd"};
    border-right: ${(props) =>
      props.carouselTab ? "0px" : "1px solid #dddddd"};
  }
`;
const ServicesGridSection = styled.div`
  display: grid;
  grid-template-columns: repeat(4, auto);
  grid-template-rows: auto;
  margin: 0.5rem 2rem 1rem 3rem;
  grid-gap: 1rem 0.5rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 1rem 2rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 1rem 2rem;
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, auto);
    margin: 0 1rem;
    grid-gap: 0 1rem;
  }
`;
const SingleServiceText = styled(FlexAlignCenterContainer)`
  > svg {
    margin-right: 0.5rem;
  }
`;
const ServiceText = styled(DefaultParagraphText)`
  font-size: 22px;
  line-height: 38px;
  letter-spacing: 0.5px;
  color: #656565;
  margin: 0.75rem 0;
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 20px;
    line-height: 28px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 20px;
    line-height: 28px;
  }
  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 24px;
  }
  @media (max-width: 375px) {
    font-size: 16px;
    line-height: 30px;
  }
`;

const DotsWrapper = styled(FlexAlignJustifyCenterContainer)`
  > div {
    display: flex;
    align-items: center;
    > div {
      margin-right: 0.5rem;
    }
  }
`;
const OtherExperienceSectionWrapper = styled(FlexAlignJustifyBetweenContainer)`
  box-sizing: border-box;
  display: flex;
  padding: 1rem;
  // img {
  //   object-fit: contain;
  // }
  @media (max-width: 1024px) {
    gap: 10px;
    flex-direction: column-reverse;
  }

  @media (max-width: 768px) {
    margin: 0;
  }
`;
const OtherExperiencetTextSectionWrapper = styled.div`
  width: 50%;
  box-sizing: border-box;
  margin-right: 2rem;
  > p {
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 400;
    font-size: 18px;
    line-height: 156.3%;
    letter-spacing: 0.02em;
    color: #2d2d2d;
    text-align: justify;
    text-justify: distribute;
    text-align-last: left;
    word-spacing: -1px;
  }
  > h3 {
    font-family: "Lato-Bold";
    font-style: normal;
    font-weight: 600;
    font-size: 32px;
    line-height: 20px;
    color: #1e1e1e;
  }
  @media (max-width: 1024px) and (min-width: 600px) {
    width: 100%;
  }
  @media (max-width: 768px) {
    width: 100%;
    margin-right: 0;
    > h3 {
      font-size: 20px;
    }
    > p {
      font-size: 14px;
    }
  }
`;
const OtherExperienceImageSectionWrapper = styled.div`
  background-color: #edf0ee;
  margin: 0 1rem 0 0;
  max-height: fit-content;
  img {
    max-height: 265px;
  }
  > div {
    // padding: 1rem;
    // width: 40%;
    margin: 0 1rem;
    border-radius: 10px;
    overflow: scroll;
    min-height: 546px;
    max-height: 546px;
    h5 {
      font-family: "Lato-Regular";
      font-size: 32px;
      font-weight: 600;
      line-height: 36px;
      letter-spacing: 0px;
      text-align: left;
      margin: 2rem 0;
    }
    p {
      font-family: "Lato-Regular";
      font-size: 16px;
      font-weight: 400;
      line-height: 31px;
      letter-spacing: 0.02em;
      text-align: justify;
      text-justify: distribute;
      text-align-last: left;
      word-spacing: -1px;
    }
  }
  @media (max-width: 768px) {
    height: 150px;
    width: 100%;
    margin: 0;
    img {
      height: 150px;
      width: 100%;
    }
    > div {
      padding: 0rem;
      // max-width: 146px;
      max-height: 146px;
      margin: 0 0.5rem;
      overflow: scroll;
      min-height: 146px;
      h5 {
        font-size: 16px;
        margin: 0 0 5px 0;
      }
      p {
        font-size: 12px;
        line-height: 16px;
      }
    }
  }
`;
const SliderArrowsDotsSection = styled(FlexAlignJustifyBetweenContainer)`
  position: relative;
  display: none;
  @media (max-width: 768px) {
    display: flex;
    left: 0rem;
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
const SliderCustomArrows = styled(FlexContainer)`
  width: 100%;
  justify-content: space-between;
`;
const SliderSingleArrow = styled(FlexAlignJustifyCenterContainer)`
  margin-right: 1rem;
  cursor: pointer;
  border: 2px solid
    ${(props) =>
      props.initialCount
        ? variables.colors.borderColor
        : variables.colors.dark};
  border-radius: 50%;
  width: 35px;
  height: 34px;
  @media (max-width: 768px) {
    margin-right: 0;
  }
`;
const BookNowButton = styled.div`
  display: flex;
  justify-content: center;
`;

const MainImageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  @media (max-width: 1024px) and (min-width: 600px) {
    align-items: center;
  }
  @media (max-width: 768px) {
    align-items: center;
  }
`;
const SubImageWrapper = styled.div`
  display: flex;
  max-height: 290px;
  max-width: 285px;
  gap: 20px;

  img {
    max-width: 270px;
  }

  @media (max-width: 1024px) and (min-width: 600px) {
    justify-content: flex-end;
    gap: 15px;
  }

  @media (max-width: 768px) {
    gap: 15px;
    max-width: 310px;
    img {
      max-width: 146px;
      max-height: 146px;
      // ${(props) => (!props.fillheight ? "max-height: 146px;" : "")}
    }
  }
`;
const SubDivWrapper = styled.div`
  padding: 0 1rem 1rem 0;
  @media (max-width: 1500px) and (min-width: 1024px) {
    img {
      max-width: 545px;
    }
  }

  @media (max-width: 1024px) and (min-width: 600px) {
    img {
      // max-width: 300px;
      height: 240px;
    }
  }

  @media (max-width: 768px) {
    padding: 0 0rem 0.5rem 0;
    img {
      max-width: 310px;
      max-height: 150px;
    }
  }
`;
const CommonSpaceContentWrapper = styled(FlexAlignJustifyBetweenContainer)`
  width: 50%;
  box-sizing: border-box;
  img {
    height: 100%;
    // width: 100%;
  }
  @media (max-width: 1024px) and (min-width: 600px) {
    // width: 100%;
    justify-content: center;
  }
  @media (max-width: 768px) {
    width: 100%;
    display: block;
    img {
      max-width: 146px;
      max-height: 146px;
    }
  }
`;
const RoomSuitesSectionWrapper = styled.div`
  box-shadow: 0px 0px 16px 0px #0000001a;
  border: 1px solid #fff;
  border-radius: 20px;
  margin: 3rem 0 60px 0;
  @media (max-width: 1199px) and (min-width: 992px) {
    margin-bottom: 40px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin-bottom: 40px;
  }
  @media (max-width: 768px) {
    margin: 1.5rem 0 30px 0;
    border-radius: 10px;
  }
`;
const ResponsiveRoomSuites = styled(RoomSuitesSectionWrapper)`
  display: none;
  @media (max-width: 768px) {
    display: block;
  }
`;
const RoomSectionMainWrapper = styled.section`
  // padding: 1.5rem 0;
  @media (max-width: 1199px) and (min-width: 992px) {
    div {
      p {
        width: 97%;
      }
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    div {
      p {
        width: 97%;
      }
    }
  }
  @media (max-width: 768px) {
    padding: 1.5rem 0 1.5rem 0;
  }
`;
const RoomsTitleWrapper = styled.div`
  margin: 0rem 2rem 0 3rem;
  h5 {
    font-family: "Lucida-Semibold";
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: 0em;
    text-align: left;
    color: #484848;
    margin: 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 1rem 2rem 0 2rem;
    h5 {
      font-family: "Lucida-Bold";
      font-weight: 700;
      font-size: 18px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 1rem 2rem 0 2rem;
    h5 {
      font-family: "Lucida-Bold";
      font-weight: 700;
      font-size: 18px;
    }
  }
  @media (max-width: 768px) {
    margin: 0 1rem;
    h5 {
      font-size: 16px;
      line-height: 20px;
    }
  }
  @media (max-width: 375px) {
    h5 {
      font-size: 16px;
      line-height: 22px;
    }
  }
`;
const ResponsiveImageGridSection = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
    padding: 0;
    margin: 0 auto;
    justify-content: center;
  }
`;
const ArrowandDotWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 0 0 0.65rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    height: 64px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    height: 64px;
  }
  @media (max-width: 768px) {
    margin: 0 1rem;
    align-items: start;
  }
`;
const ExperienceSliderArrow = styled(TestmonialSliderArrow)`
  padding: 1rem 0 0;
  width: 16%;
  @media (max-width: 768px) {
    padding: 0;
    width: 40%;
    margin: 0;
    justify-content: end;
  }
`;
const ExperienceCustomArrow = styled(TestmonialCustomArrow)`
  justify-content: space-between;
  @media (max-width: 768px) {
    width: 80%;
  }
`;
const ExperienceDotItem = styled(TestmonialDotItem)`
  width: 70px;
  height: ${(props) => (props.active ? "7px" : "2px")};
  margin: ${(props) => (props.active ? "1px 0 0" : "0")};
  border-radius: 1px;
  @media (max-width: 768px) {
    width: 24px;
    height: ${(props) => (props.active ? "4px" : "0.5px")};
  }
`;
const ExperienceDotWrapper = styled(TestmonialDotWrapper)`
  margin: 0;
`;
const ExperienceArrowDots = styled(TestmonialArrowDots)`
  align-items: center;
  margin: 0;
  @media (max-width: 768px) {
    margin: 1rem 0;
  }
`;
const ExperienceIndexWrapper = styled.p`
  font-family: "Lato-Regular";
  font-size: 26px;
  font-weight: 400;
  line-height: 44px;
  letter-spacing: 0em;
  color: #656565;
  margin: ${(props) =>
    props.firstIndex ? "0 2rem 0 0" : props.lastIndex ? "0 0 0 2rem" : "0"};
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 20px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 20px;
  }
  @media (max-width: 768px) {
    font-size: 14px;
    line-height: 16px;
    margin: ${(props) =>
      props.firstIndex
        ? "0 0.375rem 0 0"
        : props.lastIndex
        ? "0 0 0 0.375rem"
        : "0"};
  }
`;
const ExperienceSingleArrow = styled(SliderSingleArrow)`
  border: none;
  height: auto;
  width: auto;
  img {
    width: 50px;
  }
  @media (max-width: 768px) {
    margin: 3px 0 0 0;
  }
`;
const ExperienceRightArrow = styled(ExperienceSingleArrow)`
  margin: -4px 1rem 0 0;
  @media (max-width: 768px) {
    margin: 0;
    img {
      height: 36px;
    }
  }
`;
const ExperienceRightImageWrapper = styled.img`
  transform: rotate(180deg);
  margin: -0.35rem 0 0;
`;
const RoomSuitesDotContainer = styled.div`
  display: flex;
  align-items: center;
`;
const RoomSuitesWebWrapper = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;
const RoomSuitesRespWrapper = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: block;
  }
`;
export {
  ExperienceSectionWrapper,
  RoomSectionWrapper,
  Title,
  ParagraphText,
  TabSection,
  DifferentRoomSection,
  ImageGridSection,
  TabsSection,
  SingleTab,
  ServiceText,
  ServicesGridSection,
  SingleServiceText,
  ImageContainer,
  DotsWrapper,
  OtherExperienceSectionWrapper,
  OtherExperienceImageSectionWrapper,
  OtherExperiencetTextSectionWrapper,
  SliderArrowsDotsSection,
  SliderCustomArrows,
  SliderSingleArrow,
  BookNowButton,
  MainImageWrapper,
  SubImageWrapper,
  SubDivWrapper,
  CommonSpaceContentWrapper,
  RoomSuitesSectionWrapper,
  RoomSectionMainWrapper,
  RoomsTitleWrapper,
  ResponsiveImageGridSection,
  ArrowandDotWrapper,
  ExperienceSliderArrow,
  ExperienceCustomArrow,
  ExperienceDotItem,
  ExperienceDotWrapper,
  ExperienceArrowDots,
  ExperienceIndexWrapper,
  ExperienceSingleArrow,
  ExperienceRightArrow,
  ResponsiveRoomSuites,
  ExperienceRightImageWrapper,
  RoomSuitesDotContainer,
  RoomSuitesWebWrapper,
  RoomSuitesRespWrapper,
};
