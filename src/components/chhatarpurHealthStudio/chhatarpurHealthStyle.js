import styled from "styled-components";

const ChhatarpurHealthSection = styled.section`
  padding: 2rem 0 0 5.625rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2rem 3rem 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2rem 3rem 0;
  }
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;
const HealthStudioMainWrapper = styled.div`
  display: flex;
  padding: 2rem 0;
  margin: 2rem 0;
  align-items: center;
  justify-content: start;
  background-image: linear-gradient(to left, #f0f7f4 65%, transparent 50%);
  position: relative;
  @media (max-width: 1199px) and (min-width: 992px) {
    background-image: linear-gradient(to left, #f0f7f4 72%, transparent 50%);
    padding: 1rem 0;
    justify-content: space-between;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    background-image: linear-gradient(to left, #f0f7f4 72%, transparent 50%);
    padding: 1rem 0;
    justify-content: space-between;
  }
`;
const HealthStudioImageWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;
const HealthStudioContentWrapper = styled.div`
  width: 51%;
  margin: 0 0 0 4rem;
  h5 {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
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
    margin: 0.75rem 0;
    width: 95%;
    color: #656565;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 61.5%;
    margin: 0;
    h5 {
      font-size: 20px;
      line-height: 28px;
    }
    p {
      font-size: 18px;
      line-height: 32px;
      width: 80%;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    width: 61.5%;
    margin: 0;
    h5 {
      line-height: 28px;
    }
    p {
      font-size: 18px;
      line-height: 32px;
      width: 80%;
    }
  }
`;
const HealthMainImageWrapper = styled.div`
  padding: 0 0 0.5rem;
  img {
    width: 100%;
    max-width: 503px;
    height: 278px;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    img {
      max-width: 340px;
      height: auto;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    img {
      max-width: 340px;
      height: auto;
    }
  }
`;
const HealthSubImageWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 5px;
  img {
   flex: 1;
   width: 100%;
   max-width: 245px;
   height: 278px;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    img {
      max-width: 170px;
      height: auto;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    img {
      max-width: 170px;
      height: auto;
    }
  }
`;
const HealthTitleWrapper = styled.div`
  width: 90%;
`;
const HealthFlowerBg = styled.div`
  position: absolute;
  right: 10px;
  bottom: 0;
  @media (max-width: 1199px) and (min-width: 992px) {
    max-width: 200px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    max-width: 200px;
  }
`;
const HealthWebCarousel = styled.div`
  .slick-slide {
    margin: 0 !important;
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
const HealthMobCarousel = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: block;
    margin: 1rem 0;
    // overflow-x: scroll;
    // grid-gap: 16px;
    // scrollbar-width: none !important;
  }
`;
const HealthMobWrapper = styled.div`
  margin: 1rem 0;
`;
const HealthMobTitleWrapper = styled.div`
  a {
    display: flex;
    justify-content: space-around;
    position: absolute;
    width: 100%;
    bottom: 5px;
    left: 5px;
    transform: translate(2px, -12px);
    max-width: 280px;
    p {
      font-family: "Lato-Regular";
      font-size: 18px;
      font-weight: 600;
      line-height: 20px;
      letter-spacing: 0em;
      color: #13443e;
    }
  }
`;
const HeathMobImageWrapper = styled.div`
  // position: relative;
  // img {
  //   max-width: 280px;
  // }
`;
const HealthDetailTitleWrapper = styled.div`
  display: flex;
  align-items: center;
`;
const HealthDetailMainWrapper = styled.div`
  padding: 1rem 1rem 0;
`;
const HealthDetailImageWrapper = styled.div`
  height: 32px;
  img {
    border: 1px solid #f5f5f5;
    padding: 0.5rem 0.75rem;
    border-radius: 4px;
  }
`;
const HealthDetailTitleText = styled.h3`
  font-family: "Lucida-Regular";
  font-size: 34px;
  font-weight: 400;
  line-height: 40px;
  letter-spacing: 0em;
  color: #272727;
  margin: 0;
  padding: 0 1rem;
`;
const DetailMainContainer = styled.div`
  display: flex;
  flex-direction: column;
`;
const DetailTextWrapper = styled.div`
  h3 {
    font-family: Lato;
    font-size: 20px;
    font-weight: 600;
    line-height: 24px;
    letter-spacing: 0em;
    color: #484848;
  }
  p {
    font-family: Lato;
    font-size: 18px;
    font-weight: 400;
    line-height: 28px;
    letter-spacing: 0em;
    color: #656565;
  }
`;
const DetailImageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  img {
    margin: 0.5rem 0;
  }
`;
export {
  ChhatarpurHealthSection,
  HealthStudioImageWrapper,
  HealthStudioContentWrapper,
  HealthStudioMainWrapper,
  HealthMainImageWrapper,
  HealthSubImageWrapper,
  HealthTitleWrapper,
  HealthFlowerBg,
  HealthWebCarousel,
  HealthMobCarousel,
  HealthMobWrapper,
  HealthMobTitleWrapper,
  HeathMobImageWrapper,
  HealthDetailTitleWrapper,
  HealthDetailMainWrapper,
  HealthDetailImageWrapper,
  HealthDetailTitleText,
  DetailTextWrapper,
  DetailMainContainer,
  DetailImageWrapper,
};
