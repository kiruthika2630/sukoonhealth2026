import styled from "styled-components";
const MedantaMainWrapper = styled.section`
  padding: 1rem 5rem 2rem;
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;
const MedantaContainer = styled.div`
  background: #13443e;
  height: 300px;
  border-radius: 32px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  position: relative;
  p {
    font-family: "Lato-Regular";
    font-size: 22px;
    font-weight: 400;
    line-height: 38px;
    color: #fff;
    padding: 0 0 0 5rem;
    width: 50%;
    background: linear-gradient(
      270deg,
      rgba(255, 255, 255, 0) 13.37%,
      rgba(200, 211, 210, 0.096) 49.23%,
      rgba(141, 164, 161, 0.18) 82.93%,
      rgba(19, 68, 62, 0.6) 100%
    );
  }
  @media (max-width: 1199px) {
    p {
      font-size: 18px;
      line-height: 32px;
    }
  }
  @media (max-width: 768px) {
    height: 342px;
    flex-direction: column;
    p {
      padding: 1rem 1rem 0;
      font-size: 18px;
      line-height: 28px;
      width: 75%;
      margin: 1rem 0 0;
    }
  }
  @media (max-width: 375px) {
    p {
      font-size: 16px;
      line-height: 30px;
    }
  }
  @media (max-width: 360px) {
    p {
      margin: 6px 0px 0px;
    }
  }
`;
const MedantaImageWrapper = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
`;
const MedantaFlower = styled.div`
  height: 100%;
  display: none;
  align-items: end;
  img {
    width: 96px;
    height: 90px;
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
const MedantaWebImage = styled.img`
  // width: 254px;
  height: 301px;
  @media (max-width: 768px) {
    display: none;
  }
`;
const MedantaRespImage = styled.img`
  display: none;
  @media (max-width: 768px) {
    display: block;
    // width: 320px;
    height: 140px;
  }
`;
export {
  MedantaMainWrapper,
  MedantaContainer,
  MedantaFlower,
  MedantaImageWrapper,
  MedantaWebImage,
  MedantaRespImage,
};
