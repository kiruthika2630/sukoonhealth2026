import styled from "styled-components";
import { BtnWrapper } from "../experts/style";

export const DoctorsCardWrapper = styled.div`
  background-color: #f5f5f5;
  border-radius: 10px;
  position: relative;
  padding: 1.5rem 1rem 1rem 1rem;
  cursor: pointer;
  height: ${(props) => (props.height ? props.height : "auto")};
  max-width: 397px;
  max-height: 720px;

  @media (max-width: 1199px) {
    max-width: 300px;
    max-height: 570px;
  }
  @media (max-width: 1024px) {
    max-width: 220px;
    max-height: 545px;
  }
  @media (max-width: 768px) {
    min-width: 231px;
    background-color: #fff;
    padding: 0.5rem 0.5rem 0rem 0.5rem;
    border-radius: 4px;
    max-width: 220px;
    max-height: 545px;
    > img {
      height: 325px;
      width: 231px;
      border-radius: 4px;
    }
  }
  @media (max-width: 600px) {
    max-width: 250px;
    max-height: 500px;
  }
  @media (max-width: 400px) {
    min-height: 425px;
    max-width: 231px;
  }
`;
export const DoctorTextContainer = styled.div`
  height: ${(props) => (props.heightProp === true ? "175px" : "90px")};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  p {
    margin: 5px 0 10px 0;
    color: #272727;
    font-size: 20px;
    line-height: 24x;
    font-family: "Lato-Regular";
    font-weight: 600;
  }

  span {
    color: #484848;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0em;
    font-weight: 400;
    font-family: "Lato-Regular";
  }
  @media (max-width: 1300px) {
    p {
      font-size: 18px;
    }
    span {
      font-size: 16px;
    }
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    p {
      font-size: 18px;
      line-height: 24px;
      margin-top: 12px;
      margin-bottom: 2px;
    }
    span {
      font-size: 14px;
      line-height: 20px;
    }
  }
  @media (max-width: 1090px) {
    height: 210px;
  }
  @media (max-width: 1024px) {
    height: 210px;
  }
  @media (max-width: 600px) {
    height: 120px;
  }
  @media (max-width: 768px) {
    p {
      font-size: 26px;
    }
    span {
      font-size: 20px;
    }
  }
  @media (max-width: 768px) {
    margin: 0.625rem 0 0.5rem 0;
    p {
      font-size: 12px;
      color: #272727;
      font-family: "Lato-Regular";
      font-weight: 700;
      height: 18px;
      line-height: 18px;
      margin: 0;
    }
    span {
      font-size: 12px;
      height: 18px;
      line-height: 18px;
      color: #656565;
    }
  }
`;

export const ExperienceContainer = styled.div`
  background-color: #13443e;

  position: absolute;
  width: ${(props) => (props.width ? props.width : "74px")};
  height: 24px;
  top: ${(props) => (props.top ? props.top : "35px")};
  right: ${(props) => (props.right ? props.right : "30px")};
  border-radius: 4px;

  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  p {
    color: #ffffff;
    font-size: 12px;
    font-family: "Lato-Regular";
    font-weight: 500;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 74px;
    height: 24px;
    p {
      font-size: 12px;
      line-height: 18px;
      letter-spacing: 0em;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    width: 74px;
    height: 24px;
    p {
      font-size: 12px;
      line-height: 18px;
      letter-spacing: 0em;
    }
  }
  @media (max-width: 768px) {
    top: ${(props) => (props.top ? props.top : "20px")};
    right: ${(props) => (props.right ? props.right : "20px")};
    padding: 1px;
    width: 100px;
    height: 33px;
    p {
      font-size: 12px;
      line-height: 18px;
      font-weight: 400;
      margin: 0;
    }
  }
`;
export const BookNowWrapper = styled.div`
  h5 {
    font-family: "Lato-Bold";
    font-size: 20px;
    font-weight: 700;
    line-height: 32px;
    color: #13443e;
    margin: 0;
    display: flex;
    align-items: center;
    // justify-content: space-between;
    // width: 70%;
  }
  img {
    margin: 0 0 0 0.75rem;
    height: auto;
  }
  @media (max-width: 1024px) {
    h5 {
      font-size: 18px;
      line-height: 28px;
    }
  }
  @media (max-width: 768px) {
    img {
      margin: 3px 0 0 12px;
    }
  }
`;
export const CardBtnWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`;
export const CardMainWrapper = styled.div`
  padding: 0 2rem;
  
  p {
    font-family: "Lato";
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: 0em;
    text-align: left;
    color: #272727;
    span {
      font-family: "Lato-Regular";
      font-size: 22px;
      font-weight: 400;
      line-height: 32px;
      letter-spacing: 0em;
      text-align: left;
      color: #656565;
    }
  }
    
 
  @media (max-width: 768px) {
    padding: 0;
    p {
      font-size: 18px !important;
      line-height: 32px;
      span {
        font-size: 18px !important;
        line-height: 32px;
      }
    }
  }
`;
export const SubCardWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  width: 93%;
  @media (max-width: 1050px) {
    flex-direction: column-reverse;
  }
`;
export const BtnMainWrapper = styled(BtnWrapper)`
  @media (max-width: 1050px) {
    display: flex;
    justify-content: center;
    margin: 1rem 0;
  }
`;
export const ExpertDesignation = styled.div`
  width: 60%;
  @media (max-width: 768px) {
    width: 100%;
  }
`;
export const ExpertsMainImage = styled.img`
  width: 100%;
  object-fit: cover;
  // width: 308px;
  height: 433px;
  @media (max-width: 1199px) {
    width: 223px;
    height: 314px;
  }
  @media (max-width: 1024px) {
    width: 179px;
    height: 252px;
  }

  @media (max-width: 768px) {
    width: 231px;
    height: 325px;
    border-radius: 4px;
  }
  @media (max-width: 600px) {
  }
  @media (max-width: 400px) {
  }
`;
