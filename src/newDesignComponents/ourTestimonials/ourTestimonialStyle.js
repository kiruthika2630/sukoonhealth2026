import styled from "styled-components";
import {
  DotItem,
  DotWrapper,
  SliderArrowsDotsSection,
  SliderCustomArrows,
  SliderSingleArrow,
} from "../../components/testimoialSection/testimonialSectionStyle";

const OurTestiMonialSectionWrapper = styled.section`
  background: #fff;
`;
const OurTestiMonialTitleWrapper = styled.div`
  display: flex;
  padding: ${(props) =>
    props.locationProp ? "3rem 5rem 1rem" : "5rem 0 7.75rem"};
  justify-content: space-between;
  max-width: 1440px;
  margin: 0 auto;
  div {
    width: 70%;
  }
  @media (max-width: 1600px) {
    padding: ${(props) =>
      props.locationProp ? "1rem 5rem 1rem" : "0.675rem 5rem 1rem"};
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0px 50px 4px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0px 50px 4px;
  }
  @media (max-width: 768px) {
    padding: 0.5rem 2rem 1.2rem;
    div {
      width: 100%;
    }
    img {
      display: none;
    }
  }
  @media (max-width: 768px) {
    padding: 0rem 1rem 1.2rem;
  }
`;
const OurTestMonialCardWrapper = styled.div`
  border: 0.75px solid #e6e6e6;
  border-radius: 10px;
  padding: 2rem 5rem;
  width: 75%;
  margin: 0 auto;
  background: #fff;
  box-shadow: 0px 0px 24px 0px #00000012;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  /* Do not cap height — max-height was clipping long testimonial copy */
  @media (min-width: 1199px) {
    min-height: ${(props) => (props.active ? "420px" : "350px")};
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 95%;
    margin: 0;
    padding: 16px 20px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    width: 95%;
    margin: 0;
    padding: 16px 20px;
  }
  @media (max-width: 1024px) {
    padding: 1.5rem 1rem;
  }
  @media (max-width: 768px) {
    width: 92%;
    padding: 1.5rem 0.5rem;
  }
  @media (max-width: 400px) {
    width: 86%;
    margin: ${(props) =>
      props.active ? "0 0.25rem 0 2.5rem" : "0 0rem 0 1rem"};
  }
`;
const TestmonialSliderArrow = styled(SliderArrowsDotsSection)`
  left: 0;
  padding: ${(props) =>
    props.locationProp ? "3rem 1.5rem 1rem 0px" : "2.5rem 1.5rem 1rem 0px"};
  @media (max-width: 1250px) {
    padding: 1.5rem 1.5rem 2rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: ${({ disorderPage }) =>
      disorderPage ? "2.5rem 1.5rem 2.5rem" : "2.5rem 1.5rem 2rem"};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: ${({ disorderPage }) =>
      disorderPage ? "2.5rem 1.5rem 2.5rem" : "2.5rem 1.5rem 2rem"};
  }
  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;
const TestmonialCustomArrow = styled(SliderCustomArrows)`
  justify-content: center;
`;
const TestmonialSingleArrow = styled(SliderSingleArrow)`
  border: none;
  height: auto;
  margin-right: ${(props) => (props.right ? props.right : "0")};
  @media (max-width: 1024px) {
  }
  @media (max-width: 768px) {
    margin: 0;
    img {
      width: 24px;
      height: 18px;
    }
  }
  @media (max-width: 450px) {
    margin: 0;
    img {
      width: 10px;
      height: 18px;
    }
  }
`;
const TestMonialRightArrow = styled(TestmonialSingleArrow)`
  @media (max-width: 1024) {
  }
`;
const TestmonialArrowDots = styled(SliderArrowsDotsSection)`
  left: 0;
  padding: 0;
  margin: ${({ disorderPage }) =>
    disorderPage ? "0 40px" : "0 5.15rem 0 4.25rem"};
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 0 46px 0 30px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 0 46px 0 30px;
  }
  @media (max-width: 1024px) {
    margin: 0 0.75rem;
    justify-content: ${(props) =>
      props.newDesign ? "center" : "space-between"} !important;
  }
  @media (max-width: 450px) {
    margin: 0 0.25rem;
    justify-content: ${(props) =>
      props.newDesign ? "center" : "space-between"} !important;
  }
`;
const TestmonialDotWrapper = styled(DotWrapper)`
  height: auto;
  margin: 0 0.5625rem;
  @media (max-width: 768px) {
    margin: 0 0.35rem;
  }
`;
const TestmonialDotItem = styled(DotItem)`
  background-color: ${(props) => (props.active ? "#13443E" : "#D6D6D6")};
  outline: 0;
  width: ${(props) => (props.active ? "16px" : "10px")};
  height: ${(props) => (props.active ? "16px" : "10px")};
  margin: ${(props) => (props.active ? "0" : "2.5px 0 0")};

  @media (max-width: 1199px) and (min-width: 992px) {
    width: ${(props) => (props.active ? "16px" : "12px")};
    height: ${(props) => (props.active ? "16px" : "12px")};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    width: ${(props) => (props.active ? "16px" : "12px")};
    height: ${(props) => (props.active ? "16px" : "12px")};
  }

  @media (max-width: 768px) {
    width: ${(props) => (props.active ? "14px" : "10px")};
    height: ${(props) => (props.active ? "14px" : "10px")};
  }
  @media (max-width: 450px) {
    width: ${(props) => (props.active ? "10px" : "6px")};
    height: ${(props) => (props.active ? "10px" : "6px")};
  }
`;
const TestCardTitle = styled.div`
  display: flex;
  align-items: center;
  h2 {
    font-family: "Lucida-Regular";
    font-size: 50px;
    font-weight: 600;
    line-height: 60px;
    letter-spacing: 0em;
    color: #fff;
    background-color: #13443e;
    border-radius: 50%;
    margin: 0 1rem;
    width: 94px;
    height: 94px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  @media screen and (max-width: 1199px) {
    h2 {
      width: 82px;
      height: 82px;
      font-size: 44px;
      line-height: 56px;
    }
  }
  @media (max-width: 1024px) {
    border-bottom: 1px solid #e0e0e0;
    padding: 0rem 0 0.75rem;
  }
  @media (max-width: 768px) {
    h2 {
      width: 60px;
      height: 60px;
      font-size: 28px !important;
      line-height: 36px !important;
      margin: 0 1rem 0 0.5rem;
    }
  }
`;
const TestCardSubTitle = styled.div`
  padding: 0 2rem;
  margin: 0 1rem;
  border-left: 2px solid #13443e;
  h5 {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: 0em;
    margin: 6px 0;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 20px;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: 0em;
    color: #656565;
    margin: 0;
  }
  h4 {
    font-family: Lato;
    font-size: 12px;
    font-weight: 400;
    line-height: 16px;
    letter-spacing: 0em;
    color: #656565;
    margin: 0;
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    h5 {
      font-size: 20px;
      line-height: 28px;
    }
    p {
      font-size: 16px;
      line-height: 24px;
    }
  }

  @media (max-width: 768px) {
    padding: 0;
    margin: 0;
    border: none;
    h5 {
      font-size: 16px;
      line-height: 22px;
      margin: 0 0 0.15rem;
    }
    p {
      font-size: 14px;
      line-height: 22px;
    }
  }
`;
const TestCardContent = styled.div`
  margin: 3rem 1rem 0rem;
  p {
    font-family: "Lato-Regular";
    font-size: ${(props) => (props.active ? "24px" : "18px")};
    font-weight: 400;
    line-height: 36px;
    letter-spacing: 0em;
    text-align: left;
    color: #656565;
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    p {
      font-size: ${(props) => (props.active ? "22px" : "16px")};
      line-height: ${(props) => (props.active ? "32px" : "32px")};
    }
  }
  @media (max-width: 768px) {
    margin: 1rem 0.5rem;
    p {
      font-size: 18px;
      line-height: 28px;
      margin: 0;
      width: 90%;
    }
  }
  @media (max-width: 768px) {
    p {
      width: 100%;
    }
  }
`;
const TestCardQuoteimage = styled.div`
  display: flex;
  justify-content: end;
  margin: 0 1rem;
  @media (max-width: 768px) {
    display: none;
  }
`;
const MobileTestQuoteImage = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: flex;
    justify-content: end;
    margin: -1.5rem 1rem 0;
    img {
      width: 20px;
    }
  }
`;
const ReactSlickContainer = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  .slick-track {
    /* Disorder symptoms carousel: stretch so all visible cards match tallest slide */
    align-items: ${({ disorderPage }) =>
      disorderPage ? "stretch" : "center"} !important;
    padding-left: ${({ disorderPage }) => (disorderPage ? "46px" : "0")};
    .slick-slide {
      height: auto !important;
      ${({ disorderPage }) =>
        disorderPage
          ? `
        display: flex !important;
        align-self: stretch;
        & > div {
          height: 100%;
          width: 100%;
          display: flex !important;
        }
      `
          : ""}
      width: 100%;
      max-width: ${({ disorderPage }) => (disorderPage ? "615px" : "unset")};
      min-width: ${({ disorderPage }) => (disorderPage ? "615px" : "unset")};
      margin-right: ${({ disorderPage }) =>
        disorderPage ? "25px" : "10px"}!important;
      @media screen and (max-width: 1199px) {
        max-width: ${({ disorderPage }) => (disorderPage ? "461px" : "unset")};
        min-width: ${({ disorderPage }) => (disorderPage ? "461px" : "unset")};
      }
      @media screen and (max-width: 768px) {
        max-width: ${({ disorderPage }) => (disorderPage ? "302px" : "unset")};
        min-width: ${({ disorderPage }) => (disorderPage ? "302px" : "unset")};
        margin-right: ${({ disorderPage }) =>
          disorderPage ? "0px" : "10px"}!important;
      }
    }
  }
`;
const WebArrow = styled.img`
  @media (max-width: 1199px) and (min-width: 992px) {
    display: none;
  }
  @media (max-width: 991px) {
    display: block;
  }
`;
const ResponsiveArrow = styled.img`
  display: none;
  @media (max-width: 1199px) and (min-width: 992px) {
    display: block;
  }
  @media (max-width: 991px) {
    display: none;
  }
`;
export {
  OurTestiMonialSectionWrapper,
  OurTestiMonialTitleWrapper,
  OurTestMonialCardWrapper,
  TestmonialSliderArrow,
  TestmonialCustomArrow,
  TestmonialSingleArrow,
  TestmonialArrowDots,
  TestmonialDotWrapper,
  TestmonialDotItem,
  TestCardTitle,
  TestCardSubTitle,
  TestCardContent,
  TestCardQuoteimage,
  MobileTestQuoteImage,
  TestMonialRightArrow,
  ReactSlickContainer,
  WebArrow,
  ResponsiveArrow,
};
