import styled from "styled-components";
import {
  FacilitiesHeaderWrapper,
  FacilitiesItemDot,
  FacilitiesServiceHeaderText,
  // FacilitiesServiceSpan,
} from "../facilitiesServices/facilitiesServiceStyle";
import variables from "../../styles/variables";
import { TestmonialSliderArrow } from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";

const { colors } = variables;
// import { OutdoorContentWrapper } from "../facilityOutdoor/facilityOutdoorStyle";

const CommonSectionWrapper = styled.div`
  padding: ${(props) =>
    props.delhiPadding ? "0rem 5.625rem" : "2.5rem 5.625rem"};

  @media (max-width: 1199px) and (min-width: 992px) {
    padding: ${(props) => (props.delhiPadding ? "0rem 3rem" : "2.5rem 3rem")};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: ${(props) => (props.delhiPadding ? "0rem 3rem" : "2.5rem 3rem")};
  }
  @media (max-width: 768px) {
    width: ${(props) => (props.width ? props.width : "70%")};
  }
  @media (max-width: 768px) {
    padding: ${(props) => (props.padding ? props.padding : "0 1rem 0")};
    width: ${(props) =>
      props.responsiveWidth
        ? props.responsiveWidth
        : props.width
        ? props.width
        : "70%"};
    ${(props) =>
      props.margin &&
      `
        margin : 0 auto;
        `}
  }
`;
const DelhiHeaderWrapper = styled(FacilitiesHeaderWrapper)`
  width: ${(props) => (props.width ? props.width : "100%")};
  margin: 0 0 3rem;
  @media (max-width: 768px) {
    margin: ${(props) => (props.width ? "0" : "2rem 0")};
  }
`;
const HeaderTextSpan = styled.p`
  font-family: Lato-Regular;
  font-size: 24px;
  font-weight: 400;
  line-height: 40px;
  letter-spacing: 0em;
  color: #656565;
  width: 100%;
  margin: 1rem 0;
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
    font-size: 20px;
    line-height: 36px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 20px;
    line-height: 36px;
  }
  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 28px;
    letter-spacing: 0em;
    text-align: left;
    width: 100%;
    margin: 0;
    display: none;
  }
`;

const RoomSuitesWrapper = styled.div`
  // border: 1px solid #fff;
  // border-radius: 15px;
  // box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.25);
  margin-bottom: 3rem;
  @media (max-width: 768px) {
    margin: 0;
  }
`;

const SubRoomSuitesWrapper = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.odd ? "row" : "row-reverse")};
  align-items: center;
  @media (max-width: 1024px) {
    flex-direction: column;
    align-items: center;
    padding: 0 1rem 0 0;
  }
`;
const ImageWrapper = styled.div`
  padding: ${(props) => (props.odd ? "1rem 0" : "1rem")};
  img {
    // border-radius: 15px;
  }
  @media (max-width: 1024px) {
    display: none;
    padding: 0;
    img {
      width: 100%;
      height: 342px;
      border-radius: 5px;
    }
  }
`;
const ContentWrapper = styled.div`
  padding: ${(props) => (props.odd ? "0rem 0 0 3.5rem" : "0 0.5rem 0 0")};
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: ${(props) => (props.odd ? "0rem 0 0 3.25rem" : "0 0.5rem 0 0")};
  }
  @media (max-width: 1024px) {
    padding: 0;
  }
`;
const HeaderTextWrapper = styled.div`
  h4 {
    font-family: "Lucida-Bold";
    font-size: ${(props) => (props.delhiPage ? "50px" : "54px")};
    font-weight: 700;
    line-height: 60px;
    letter-spacing: 0em;
    // margin: 1.75rem 0;
    color: #272727;
    margin: 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    h4 {
      font-size: 36px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    h4 {
      font-size: 36px;
    }
  }
  @media (max-width: 768px) {
    h4 {
      font-size: 24px;
      line-height: 28px;
      margin: 1rem 0;
    }
  }
`;
const ContentListWrapper = styled.div`
  padding: 1rem 0;
  display: flex;
  // p {
  //   margin: 0;
  //   // padding: 0 1rem;
  //   font-family: Lato-Regular;
  //   font-size: 20px;
  //   font-weight: 500;
  //   line-height: 35px;
  //   letter-spacing: -0.01em;
  //   // text-align: left;
  //   text-align: justify;
  //   text-justify: distribute;
  //   text-align-last: left;
  //   word-spacing: -1px;
  // }
  @media (max-width: 1024px) {
    padding: 0;
  }
`;
const SubListWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;
const FacilityDot = styled.div`
  padding: 0.25rem 0;
`;
const NumberListWrapper = styled.div`
  display: flex;
  padding: 0 0 1rem 0;
  align-items: center;
  gap: 15px;
  @media (max-width: 768px) {
    padding: 0 0 0.5rem 0;
  }
`;
const FacilityDotSpan = styled(FacilitiesItemDot)`
  @media (max-width: 768px) {
    display: block;
  }
`;
const DiningWrapper = styled.div`
  margin: 2rem 0;
  h5 {
    font-family: "Lato-Semibold";
    font-weight: 600;
    font-size: 36px;
    color: rgb(72, 72, 72);
    line-height: 44px;
    margin: 1rem 0;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 22px;
    color: rgb(101, 101, 101);
    font-weight: 400;
    line-height: 38px;
    letter-spacing: 0em;
    margin: 1rem 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    h5 {
      font-size: 20px;
      line-height: 28px;
    }
    p {
      font-size: 18px;
      line-height: 32px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    h5 {
      font-size: 28px;
      line-height: 44px;
    }
    p {
      font-size: 20px;
      line-height: 36px;
    }
  }
  @media (max-width: 768px) {
    margin: 1rem 0;
    h5 {
      font-size: 20px;
      line-height: 28x;
      margin-bottom: 0;
    }
    p {
      font-size: 16px;
      line-height: 24px;
      margin-top: 0;
    }
  }
`;
const DiningImage = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-gap: 1rem;
  padding: 0;
  cursor: pointer;
  img {
    margin: 0 1rem 1rem 0;
    border-radius: 15px;
  }

  @media (max-width: 1350px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
    justify-items: center;
  }

  @media (max-width: 700px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;
const SpaWrapper = styled(DelhiHeaderWrapper)`
  @media (max-width: 768px) {
    width: 95%;
    margin: 3rem auto;
    padding-left: 1rem;
  }
  @media (max-width: 450px) {
    margin: 0 10px;
    padding: 0;
  }
`;
const SpaHeaderWrapper = styled(FacilitiesServiceHeaderText)`
  text-align: center;
`;
const SpaContentWrapper = styled.div`
  display: flex;
  padding: 2rem 0;
  flex-direction: column;
  img {
    max-width: 620px;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0.5rem 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0.5rem 0;
  }
  @media (max-width: 1350px) {
    flex-direction: column;
    img {
      padding: 1rem 0;
      display: flex;
      margin: auto;
      max-width: 500px;
    }
  }
  @media (max-width: 1024px) {
    padding: 0;
    display: none;
  }
`;
const SpaContentSubWrapper = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.index % 2 === 0 ? "row" : "row-reverse")};
  margin: 1rem 0;
  align-items: center;
  h5 {
    font-family: "Lato-Regular";
    font-size: 28px;
    font-weight: 600;
    line-height: 40px;
    letter-spacing: 0em;
    margin: 0;
    color: #484848;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 22px;
    font-weight: 400;
    line-height: 38px;
    letter-spacing: 0em;
    width: 97%;
    color: #656565;
    margin: 0.75rem 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 0;
    h5 {
      font-size: 20px;
      line-height: 28px;
    }
    p {
      font-size: 18px;
      line-height: 32px;
      width: 93%;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    h5 {
      font-size: 28px;
      line-height: 40px;
    }
    p {
      font-size: 20px;
      line-height: 36px;
    }
  }
  @media (max-width: 768px) {
    flex-direction: column;
    margin: 0;
    border: 1px solid #f0f0f0;
    box-shadow: 0px 0px 9px 0px #0000001f;
    border-radius: 6px;
    max-width: 337px;
    margin: 0 1rem;
    h5 {
      font-size: 16px;
      line-height: 22px;
      margin: 0;
    }
    p {
      margin: 0.5rem 0;
      font-size: 16px;
      line-height: 30px;
      width: 100%;
    }
    img {
      max-width: -webkit-fill-available;
      margin: 0;
    }
  }
`;
const DinningGridImage = styled.div`
  position: relative;
  > div {
    > img {
      width: 310px;
      height: 400px;
    }
  }
`;
const DiningTextWrapper = styled.div`
  color: ${colors.light};
  position: absolute;
  bottom: 0;
  width: 75%;
  padding-left: 0.75rem;
  padding-bottom: 1.5rem;
  transform: scale(1);
  transition: transform 0.5s;
  img {
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 0;
  }
  > h5 {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 700;
    line-height: 20px;
    letter-spacing: 0px;
    text-align: left;
    margin: 0;
    position: relative;
  }
  > p {
    font-family: "Lato-Regular";
    font-size: 14px;
    font-weight: 300;
    line-height: 25px;
    letter-spacing: 0.055em;
    // text-align: left;
    text-align: justify;
    text-justify: distribute;
    text-align-last: left;
    word-spacing: -1px;
    text-transform: capitalize;
    position: relative;
    z-index: 2;
    margin-bottom: 0;
  }
  @media (max-width: 1024px) {
    padding-left: 0.5rem;

    > h5 {
      font-size: 14px;
    }
    > p {
      font-size: 10px;
    }
  }
`;
const DelhiImageWrapper = styled.div`
  display: none;
  @media (max-width: 1024px) {
    display: flex;
    padding: 0;
    justify-content: center;
    img {
      width: auto;
      height: 342px;
      border-radius: 5px;
    }
  }
  @media (max-width: 768px) {
    img {
      max-width: 100%;
      width: auto;
    }
  }
`;
const ResponsiveHeaderText = styled(HeaderTextSpan)`
  display: none;
  @media (max-width: 768px) {
    display: block;
    span {
      font-family: "Lato-Bold";
      font-size: 16px;
      font-weight: 700;
      line-height: 28px;
      letter-spacing: 0em;
      padding: 0 0 0 2px;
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
  }
  @media (max-width: 768px) {
    margin: 10px 0;
  }
`;
const SpaMainWrapper = styled.div`
  margin: 1rem 0 0;
  h5 {
    font-family: "Lato-Semibold";
    font-weight: 600;
    font-size: 36px;
    color: rgb(72, 72, 72);
    line-height: 44px;
    margin: 1rem 0;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 22px;
    color: rgb(101, 101, 101);
    font-weight: 400;
    line-height: 38px;
    letter-spacing: 0em;
    margin: 1rem 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 95%;
    h5 {
      font-size: 20px;
      line-height: 28px;
    }
    p {
      font-size: 18px;
      line-height: 32px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    width: 95%;
    h5 {
      font-size: 28px;
      line-height: 44px;
    }
    p {
      font-size: 20px;
      line-height: 36px;
    }
  }
  @media (max-width: 768px) {
    width: 90%;
    padding: 0 1rem;
    margin: 1rem 0 0;
    h5 {
      font-size: 16px;
      line-height: 22px;
    }
    p {
      font-size: 16px;
      line-height: 30px;
    }
  }
`;
const SpaSubContentWrapper = styled.div`
  margin: ${(props) =>
    props.index % 2 === 0 ? "0 0 0 3.75rem" : "0 3.75rem 0 0"};
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: ${(props) => (props.index % 2 === 0 ? "0 0 0 3.75rem" : "0")};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: ${(props) => (props.index % 2 === 0 ? "0 0 0 3.75rem" : "0")};
  }
  @media (max-width: 1024px) {
    margin: 1rem 0.75rem;
  }
`;
const ComfortTitleWrapper = styled.div`
  width: 74%;
  padding: 1.75rem 0 0;
  @media (max-width: 1350px) {
    width: 80%;
  }
  @media (max-width: 1024px) {
    width: 100%;
    padding: 0;
  }
`;
const SpaResponsiveWrapper = styled.div`
  display: none;
  @media (max-width: 1024px) {
    display: block;
    margin: 1rem 0;
    .slick-slide {
      margin: 0px 10px 0 0 !important;
    }
  }
`;
const SpaSliderArrow = styled(TestmonialSliderArrow)`
  @media (max-width: 768px) {
    padding: 1.5rem 0px 0rem;
  }
`;
const Flip = styled.div`
  position: relative;
  display: inline-block;
  margin-right: 2px;
  margin-bottom: 1em;
  min-width: 300px;
  min-height: 400px;
  &:hover {
    transform: none !important;
  }
  @media (max-width: 769px) {
    min-height: 400px;
  }
  @media (max-width: 768px) {
    min-height: 350px;
  }
  @media (max-width: 767px) {
    min-width: 100% !important;
    margin-bottom: 0em;
  }
  @media (max-width: 1370px) {
    min-width: 275px;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin-bottom: 0.5rem;
  }

  @media (max-width: 992px) and (min-width: 768px) {
    margin-bottom: 0.5rem;
  }
`;
const FrontWrapper = styled.div`
  display: block;
  color: white;
  width: inherit;
  background-size: cover !important;
  background-position: center !important;
  height: 100%;
  background: rgba(194, 222, 213, 1);
  @media (max-width: 820px) {
    min-height: 472px !important;
  }
  @media (max-width: 768px) {
    min-height: 350px !important;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    max-width: 320px;
    min-height: 390px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    max-width: 320px;
    min-height: 390px;
  }
`;
export {
  ContentListWrapper,
  ContentWrapper,
  CommonSectionWrapper,
  DelhiHeaderWrapper,
  DinningGridImage,
  DiningImage,
  DiningTextWrapper,
  DiningWrapper,
  FacilityDot,
  FacilityDotSpan,
  HeaderTextSpan,
  HeaderTextWrapper,
  ImageWrapper,
  NumberListWrapper,
  RoomSuitesWrapper,
  SpaContentWrapper,
  SpaContentSubWrapper,
  SpaHeaderWrapper,
  SpaWrapper,
  SubListWrapper,
  SubRoomSuitesWrapper,
  DelhiImageWrapper,
  ResponsiveHeaderText,
  SpaMainWrapper,
  SpaSubContentWrapper,
  ComfortTitleWrapper,
  SpaResponsiveWrapper,
  SpaSliderArrow,
  Flip,
  FrontWrapper,
};
