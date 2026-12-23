import styled from "styled-components";
import {
  TestmonialArrowDots,
  TestmonialSliderArrow,
} from "../ourTestimonials/ourTestimonialStyle";

const D2RTitleCardWrapper = styled.div`
  padding: 1.875rem 0 0rem 0rem;
  @media screen and (max-width: 1440px) {
    padding: 1.875rem 0 0rem 5.625rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2.5rem 0 0rem 3.125rem;
    width: 90%;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2.5rem 0 0rem 3.125rem;
    width: 90%;
  }
  @media (max-width: 768px) {
    padding: 2rem 1rem 1rem;
  }
`;

const D2RCardWrapper = styled.div`
  padding: 1rem 0 0.75rem 0rem;
  margin: 2rem 0 1rem;
  display: flex;
  @media screen and (max-width: 1440px) {
    padding: 1rem 0 0.75rem 5.625rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 1.5rem 0 0.75rem 3rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 1.5rem 0 1.5rem 3rem;
  }
  @media (max-width: 1024px) {
    padding: 2rem 1rem;
    display: none;
  }
`;

const D2RSubHeaderWrapper = styled.div`
  width: 40%;
  img {
    margin-bottom: 10px;
  }
  h5 {
    font-family: "Lato-Bold";
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: 0em;
    color: #484848;
    margin: 0;
    margin-bottom: 12px;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 22px;
    font-weight: 400;
    line-height: 38px;
    letter-spacing: 0em;
    color: #656565;
    margin: 0;
    padding-right: 45px;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 34%;
    margin: 0 12px 0 0;
    h5 {
      font-size: 28px;
      line-height: 36px;
    }
    p {
      font-size: 22px;
      line-height: 32px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    h5 {
      font-size: 28px;
      line-height: 36px;
    }
    p {
      font-size: 22px;
      line-height: 32px;
    }
  }
`;

const CarouselContainer = styled.div`
  width: 62%;
  @media screen and (max-width: 1199px) {
    width: 65%;
  }
  .slick-track {
    align-items: flex-start;
    .slick-slide img {
      width: 338px;
      height: 426px;
      object-fit: cover;
      @media screen and (max-width: 1199px) {
        width: 252px;
        height: 318px;
      }
      @media screen and (max-width: 768px) {
        width: auto;
        height: auto;
      }
    }
    .slick-slide.slick-active.slick-current img {
      width: 338px;
      height: 476px;
      @media screen and (max-width: 1199px) {
        width: 252px;
        height: 355px;
      }
      @media screen and (max-width: 768px) {
        width: auto;
        height: auto;
      }
    }
  }
`;

const D2RImageWrapper = styled.div`
  position: relative;
  img {
    // min-height: ${(props) => (props.active ? "525px" : "425px")};
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    img {
      min-height: auto;
      max-width: 260px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    img {
      min-height: auto;
      max-width: 260px;
    }
  }
`;

const D2RContentWrapper = styled.div``;

const D2RResponsiveWrapper = styled.div`
  display: none;
  @media (max-width: 1024px) {
    display: block;
  }
`;

const ResponsiveWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
`;

const D2RResponsiveTitle = styled.h3`
  font-family: "Lato-Regular";
  font-size: 18px;
  font-weight: 400;
  line-height: 28px;
  letter-spacing: 0em;
  color: #ffffff;
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  box-sizing: border-box;
  padding: 0rem 1rem 1.5rem 1rem;
  margin: 0;
  height: 170px;
  width: 100%;
  background: linear-gradient(
    1deg,
    rgba(0, 0, 0, 0.68) 42.77%,
    rgba(0, 0, 0, 0) 76.39%
  );
  display: flex;
  align-items: end;
`;

const D2RResponsiveDescription = styled.p`
  font-family: "Lato-Regular";
  font-size: 16px;
  font-weight: 400;
  line-height: 28px;
  letter-spacing: 0em;
  color: #656565;
  display: block;
  width: 100%;
  box-sizing: border-box;
  padding: 0 1rem;
  margin: 1rem 0 0;
  @media (max-width: 1024px) {
    margin: 1rem 0 0;
  }
`;

const D2RResponsiveImage = styled.div`
  position: relative;
  display: block;
  width: 100%;
  overflow: hidden;
  img {
    width: 100%;
    display: block;
    object-fit: cover;
  }
`;

const D2RImageTitle = styled.div`
  position: absolute;
  bottom: 32px;
  background: #ffffffb2;
  backdrop-filter: blur(4px);
  display: flex;
  width: 68%;
  justify-content: center;
  margin: 0 0 0 1.25rem;
  p {
    font-family: "Lato-Bold";
    font-size: 24px;
    font-weight: 600;
    line-height: 34px;
    letter-spacing: 0em;
    text-align: left;
    padding: 0 1.25rem;
    color: #484848;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    p {
      font-size: 18px;
      line-height: 26px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    p {
      font-size: 18px;
      line-height: 26px;
    }
  }
`;

/** Wraps react-slick on mobile so slides/images span the full viewport width */
const ResponsiveD2RSlider = styled.div`
  width: 100%;
  .slick-list {
    margin: 0;
    padding: 0 !important;
  }
  .slick-slide {
    width: 100% !important;
  }
  .slick-slide > div {
    width: 100%;
  }
`;

const D2RDotsWrapper = styled(TestmonialArrowDots)`
  margin: 0 2rem;
`;

const D2RSliderArrow = styled(TestmonialSliderArrow)`
  @media (max-width: 768px) {
    padding: 0 1.5rem 1.5rem;
  }
`;

const D2RCardMainContainer = styled.section`
  background-color: #f5f7f6;
`;

export {
  D2RCardWrapper,
  D2RSubHeaderWrapper,
  D2RTitleCardWrapper,
  D2RContentWrapper,
  CarouselContainer,
  D2RImageWrapper,
  D2RResponsiveWrapper,
  ResponsiveWrapper,
  D2RResponsiveDescription,
  D2RResponsiveTitle,
  D2RResponsiveImage,
  D2RImageTitle,
  ResponsiveD2RSlider,
  D2RDotsWrapper,
  D2RSliderArrow,
  D2RCardMainContainer,
};
