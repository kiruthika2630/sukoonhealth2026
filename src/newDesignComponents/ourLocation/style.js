import styled from "styled-components";

/** Use inside a page that already defines max-width/padding (e.g. conditions master). */
export const OurLocationContainerFlat = styled.section`
  padding: 0;
  margin: 0;
  width: 100%;
  max-width: none;
`;

export const OurLocationContainer = styled.section`
  padding: 1.5rem 5rem 0rem 5rem;
  margin: 0 auto;
  max-width: 1440px;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2.5rem 3.125rem 1rem 3.125rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2.5rem 3.125rem 1rem 3.125rem;
  }
  @media (max-width: 768px) {
    padding: 1rem 2rem;
  }
  @media (max-width: 768px) {
    padding: 1.875rem 1rem 0;
  }
`;
export const TitleWrapper = styled.div`
  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const LocationsCardWrapper = styled.div`
  padding: ${(props) => (props.cusPadding ? "1rem 0 0 0" : "2.3rem 0 0 0")};
  display: flex;
  justify-content: space-between;
  gap: 18px;
  @media (max-width: 1400px) {
    display: grid;
    grid-template-columns: repeat(4, auto);
    // place-items: center;
    // justify-content: center;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    display: grid;
    grid-template-columns: repeat(2, auto);
    place-items: center;
    justify-content: center;
    grid-gap: 0 18px;
  }

  @media (max-width: 992px) and (min-width: 768px) {
    display: grid;
    grid-template-columns: repeat(2, auto);
    place-items: center;
    gap: 10px;
    justify-content: center;
    grid-gap: 0 18px;
  }
  @media (max-width: 768px) {
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 10px;
    place-items: center;
  }
  @media (max-width: 768px) {
    padding: ${(props) =>
      props.cusPadding ? "0.5rem 0 0 0" : "1.125rem 0 0 0"};
    width: 100%;
  }
`;
export const LocationCardIMage = styled.img`
  width: 100%;
`;
export const LocationCardContainer = styled.div``;
export const LocationCard = styled.div`
  max-width: 410px;
  max-height: 472px;

  position: relative;
  cursor: pointer;
  perspective: 1000px;

  transition: transform 0.8s;
  transform-style: preserve-3d;
  &:hover {
    transform: rotateY(180deg);
  }
  @media (max-width: 768px) {
    width: 100%;
    img:nth-child(0) {
      width: 100%;
    }
  }
`;

export const FrontCard = styled.div``;
export const HintText = styled.p`
  position: absolute;
  bottom: 20px;
  left: 50%;
  color: #fff;
  font-family: "Lato-Regular";
  font-size: 24px;
  font-weight: 600;
  line-height: 30px;
  letter-spacing: 0em;
  margin: 0;
  transform: translateX(-50%);
  width: 90%;
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 24px;
    line-height: 30px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 24px;
    line-height: 30px;
  }
  @media (max-width: 768px) {
    font-size: 24px;
    line-height: 30px;
  }
`;
export const LinearColor = styled.div`
  width: 100%;
  height: ${(props) => (props.cusHeight ? "68px" : "100px")};
  background: linear-gradient(
    9deg,
    rgba(0, 0, 0, 0.68) 42.77%,
    rgba(0, 0, 0, 0) 76.39%
  );
  position: absolute;
  bottom: 0;
`;

export const BackgroundContent = styled.div`
  background-color: #c2ded5;
  color: white;
  transform: rotateY(180deg);
  width: auto;
  backface-visibility: hidden;
  padding: 2rem;
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;

  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (max-width: 768px) {
    padding: 1rem;
  }
  @media (max-width: 1100px) {
    padding: 1.5rem;
  }
`;

export const BtnWrap = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  button {
    padding: 0.5rem;
    font-weight: 600;
    font-size: 14px;
    font-family: Lato-Regular;

    &:hover {
      color: #fff;
      background-color: #13443e;
    }
  }
  span {
    a {
      font-weight: 600;
      font-size: 16px;
      font-family: Lato-Regular;
      color: #13443e;
      cursor: pointer;
      img {
        display: none;
      }
    }
  }
  @media (max-width: 1400px) {
    button {
      padding: 1rem 1.5rem;
      font-size: 16px;
    }
  }
  @media (max-width: 768px) {
    padding-bottom: 1.5rem;
    button {
      font-size: 14px;
      padding: 0.75rem 1.5rem;
    }
    span {
      display: flex;
      justify-content: space-evenly;
      font-size: 14px;
      img {
        display: block;
        width: 12px;
      }
    }
  }
  @media (max-width: 350px) {
    width: 100%;
  }
`;

export const TextContainer = styled.div`
  min-height: 270px;
  @media screen and (max-width: 768px) { 
    margin-top: 20px;
  }
  h2 {
    color: #13443e;
    font-weight: 600;
    font-family: "Lato-Regular";
    font-size: 28px;
    line-height: 34px;
    margin: 0;
    @media screen and (max-width: 1199px) {
      font-size: 28px !important;
      line-height: 34px !important;
    }
    @media screen and (max-width: 768px) {
      font-size: 28px !important;
      line-height: 34px !important;
    }
  }
  p {
    color: #13443e;
    font-family: "Lato-Regular";
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    @media screen and (max-width: 1199px) {
      font-size: 16px !important;
      line-height: 24px !important;
    }
    @media screen and (max-width: 768px) {
      font-size: 16px !important;
      line-height: 24px !important;
      margin: 8px 0 0;
      padding: 0 !important;
    }
    > a {
      text-decoration: underline !important;
      color: #13443e !important;
      font-weight: 700 !important;
      // &:hover {
      //   text-decoration: underline;
      // }
  
  }
  

  @media (max-width: 1370px) {
    p {
      line-height: 30px;
    }
  }
  @media (max-width: 768px) {
    padding-top: 1.5rem;
    p {
      font-size: 24px;
    }
  }
`;
export const RotateIcon = styled.img`
  position: fixed;
  top: 20px;
  right: 25px;
`;
