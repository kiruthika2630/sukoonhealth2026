import styled from "styled-components";
import {
  TestmonialArrowDots,
  TestmonialSliderArrow,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";

const OutDoorTitleCardWrapper = styled.div`
  padding: 2.5rem 0 2.5rem 5.625rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2.5rem 0 2.5rem 3rem;
    width: 90%;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2.5rem 0 2.5rem 3rem;
    width: 90%;
  }
  @media (max-width: 768px) {
    padding: 0rem 1rem 1rem;
  }
`;
const OutDoorCardWrapper = styled.div`
  padding: 2.5rem 0 2.5rem 5.625rem;
  margin: 2rem 0 1rem;
  display: flex;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2.5rem 0 2.5rem 3rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2.5rem 0 2.5rem 3rem;
  }
  @media (max-width: 1024px) {
    padding: 2rem 1rem;
    display: none;
  }
`;
const OutDoorSubHeaderWrapper = styled.div`
  width: 40%;
  h5 {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: 0em;
    color: #484848;
    margin: 0;
    margin-bottom:12px;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 22px;
    font-weight: 400;
    line-height: 38px;
    letter-spacing: 0em;
    color: #656565;
    margin: 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 34%;
    margin: 0 12px 0 0;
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
      line-height: 60px;
    }
    p {
      font-size: 20px;
      line-height: 36px;
    }
  }
`;
const CarouselContainer = styled.div`
  width: 62%;
  .slick-track {
    align-items: flex-start;
  }
`;
const OutDoorImageWrapper = styled.div`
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
const OutdoorContentWrapper = styled.div``;
const OutdoorResponsiveWrapper = styled.div`
  display: none;
  @media (max-width: 1024px) {
    display: block;
  }
`;
const ResponsiveWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;
const OutDoorResponsiveTitle = styled.h3`
  font-family: "Lato-Regular";
  font-size: 22px;
  font-weight: 600;
  line-height: 32px;
  letter-spacing: 0em;
  color: #ffffff;
  position: absolute;
  bottom: 0;
  padding: 0 1rem;
`;
const OutDoorResponsiveDescription = styled.p`
  font-family: "Lato-Regular";
  font-size: 18px;
  font-weight: 400;
  line-height: 28px;
  letter-spacing: 0em;
  color: #656565;
  display: flex;
  width: 85%;
  padding: 0 0.25rem;
  @media (max-width: 1024px) {
    justify-content: center;
    width: 100%;
    margin: 1rem 0 0;
  }
`;
const OutDoorResponsiveImage = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
`;
const OutDoorImageTitle = styled.div`
  position: absolute;
  bottom: 32px;
  background-color: #ffffffb2;
  display: flex;
  width: 60%;
  justify-content: center;
  margin: 0 0 0 1.25rem;
  p {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 600;
    line-height: 34px;
    letter-spacing: 0em;
    text-align: left;
    padding: 0 1.25rem;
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
const ChhatarpurDotsWrapper = styled(TestmonialArrowDots)`
  margin: 0 2rem;
`;
const OutDoorSliderArrow = styled(TestmonialSliderArrow)`
  @media (max-width: 768px) {
    padding: 0 1.5rem 1.5rem;
  }
`;
const OutDoorCardMainContainer = styled.section`
  background-color: #f5f7f6;
`;
export {
  OutDoorCardWrapper,
  OutDoorSubHeaderWrapper,
  OutDoorTitleCardWrapper,
  OutdoorContentWrapper,
  CarouselContainer,
  OutDoorImageWrapper,
  OutdoorResponsiveWrapper,
  ResponsiveWrapper,
  OutDoorResponsiveDescription,
  OutDoorResponsiveTitle,
  OutDoorResponsiveImage,
  OutDoorImageTitle,
  ChhatarpurDotsWrapper,
  OutDoorSliderArrow,
  OutDoorCardMainContainer,
};
