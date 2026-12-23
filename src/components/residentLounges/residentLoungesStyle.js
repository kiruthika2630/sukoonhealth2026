import styled from "styled-components";
import {
  TestmonialArrowDots,
  TestmonialSliderArrow,
} from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";

const ResidentLoungesWrapper = styled.div`
  padding: 4rem 4.5rem 2.5rem;
  .slick-slide {
    margin: 0 !important;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2rem 3rem;
  }
  @media (max-width: 1024px) {
    padding: 0;
    margin: 0 0.25rem;
    border-radius: 10px;
    background-color: #fff;
  }
`;

const ResidentCardWrapper = styled.div`
  display: flex;
  flex-direction: row;
  @media (max-width: 1024px) {
    flex-direction: column-reverse;
    align-items: center;
    background-color: #f5f7f6;
    border-radius: 10px;
    padding: 0rem 1rem;
  }
  @media screen and (max-width: 768px) {
    padding-bottom: 1rem;
  }
`;
const ResidentContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  // justify-content: space-between;
  h4, h3 {
    font-family: "Lucida-Bold";
    font-size: 50px;
    font-weight: 700;
    line-height: 60px;
    letter-spacing: 0em;
    color: #272727;
    margin: 0 0 12px 0;
    padding: 3rem 0 0.8rem;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 22px;
    font-weight: 400;
    line-height: 38px;
    letter-spacing: 0em;
    color: #656565;
    margin: 0;
    width: 92%;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    h4, h3 {
      font-size: 24px;
      line-height: 32px;
      padding: 2.25rem 0 0.8rem;
      margin: 0 0 12px 0;
    }
    p {
      font-size: 18px;
      line-height: 32px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    h4, h3 {
      margin: 0 0 12px 0;
      font-size: 24px;
      line-height: 32px;
    }
    p {
      font-size: 18px;
      line-height: 32px;
    }
  }
  @media (max-width: 768px) {
    padding: 0 0.5rem;
    h4, h3 {
      font-size: 24px;
      line-height: 32px;
      padding: 1rem 0;
      margin: 0 0 12px 0;
    }
    p {
      font-size: 16px;
      line-height: 24px;
      width: 95%;
    }
  }
`;
const ResidentImageWrapper = styled.div`
  img {
    width: 410px;
    border-radius: 5px;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    img {
      width: auto;
      max-width: 400px;
    }
  }
  @media (max-width: 1150px) {
    img {
      max-width: 300px;
    }
  }

  @media (max-width: 1024px) {
    display: none;
  }
`;
const ResidentButtonWrapper = styled.div`
  display: flex;
  margin: 1.5rem 0;
  justify-content: start;
  a {
    button {
      padding: 1rem 0rem;
      font-family: "Lato-Regular";
      font-size: 20px;
      font-weight: 700;
      line-height: 32px;
      letter-spacing: 0em;
      width: 273px;
      &:hover {
        color: #fff;
        background-color: #13443e;
        box-shadow: 0 0 11px rgba(33, 33, 33, 0.6);
      }
    }
  }
  > a {
    div {
      border: 2px solid #13443e;
      padding: 1rem 0rem;
      border-radius: 4px;
      width: 273px;
      margin: 0 1.875rem;
      &:hover {
        box-shadow: 0 0 11px rgba(33, 33, 33, 0.6);
      }
      p {
        color: #13443e;
        font-family: "Lato-Bold";
        font-size: 20px;
        font-weight: 700;
        line-height: 32px;
        letter-spacing: 0em;
        text-align: center;
        width: 100%;
      }
    }
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    margin: 2rem 0 2rem;
    a {
      button {
        font-size: 18px;
        line-height: 22px;
      }
    }
    > a {
      div {
        p {
          font-size: 18px;
          line-height: 22px;
        }
      }
    }
  }

  @media (max-width: 1024px) {
    flex-direction: row;
    justify-content: space-between;
    margin: 0.75rem 0 0;
    align-items: center;
    a {
      button {
        padding: 0.75rem;
        font-size: 18px;
        line-height: 24px;
        border-radius: 4px;
        height: 52px;
        width: 100%;
      }
    }
    > a {
      margin: 1rem 0;
      width: 48%;
      div {
        padding: 0.75rem 1rem;
        border-radius: 4px;
        margin: 0;
        width: auto;
        p {
          font-size: 18px;
          line-height: 24px;
        }
      }
    }
  }
  @media (max-width: 395px) {
    flex-direction: column;
    a {
      button {
        width: -webkit-fill-available;
        font-size: 16px;
        line-height: 20px;
      }
    }
    > a {
      width: -webkit-fill-available;
    }
      div{
      p{
       font-size:16px;
      }
    }
  }
`;
const ResponsiveResidentImageWrapper = styled.div`
  display: none;
  @media (max-width: 1024px) {
    display: block;
    margin: 0.75rem 0 0;
    img {
      border-radius: 10px;
      max-width: 315px;
      max-height: 325px;
      min-height: 325px;
      object-fit: cover;
    }
  }
  @media (max-width: 350px) {
    img {
      max-width: 270px;
    }
  }
`;
const modalStyle = {
  overlay: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    // transition: "all 2s",
    zIndex: "33333",
  },
  content: {
    background: "#F0F7F4",
    boxShadow: "0px 0px 9px rgba(0, 0, 0, 0.25)",
    borderRadius: "10px",
    // maxWidth: "1200px",
    position: "static",
    maxHeight: "92vh",
    padding: "2rem",
    boxSizing: "border-box",
  },
};
const ResidentSliderArrow = styled(TestmonialSliderArrow)`
  padding: 4rem 1.5rem 3rem 0px;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2.75rem 1.5rem 2rem 0px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2.75rem 1.5rem 2rem 0px;
  }
  @media (max-width: 768px) {
    padding: 1.5rem 0px 1rem 0px;
  }
`;
const ResidentArrowDots = styled(TestmonialArrowDots)`
  margin: 0 3rem;
`;
const ResidentMainWrapper = styled.section`
  background-color: #f5f7f6;
`;
export {
  ResidentLoungesWrapper,
  ResidentCardWrapper,
  ResidentContentWrapper,
  ResidentImageWrapper,
  modalStyle,
  ResidentButtonWrapper,
  ResponsiveResidentImageWrapper,
  ResidentSliderArrow,
  ResidentArrowDots,
  ResidentMainWrapper,
};
