import styled from "styled-components";
import variables from "../../styles/variables";
const { colors } = variables;

const modalStyle = {
  overlay: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "33333",
  },
  content: {
    background: colors.light,
    boxShadow: "0px 0px 24px 0px #00000012",
    borderRadius: "10px",
    maxWidth: "1312px",
    position: "static",
    maxHeight: "92vh",
    padding: "2rem 4.875rem",
    boxSizing: "border-box",
    width: "100%",
    border: "1px solid #E0E0E0",
  },
};

const InsuranceSectionWrapper = styled.section`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-gap: 2rem;
  padding: 0 0 0.9375rem;
  @media (max-width: 1600px) {
    padding: 1rem 0rem 0rem;
  }
  @media (max-width: 1450px) {
    padding: 0.5rem 5rem 0.9375rem;
  }
  @media (max-width: 1300px) {
    grid-template-columns: repeat(5, 1fr);
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0.5rem 3.125rem 0.9375rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 1rem 3.125rem 0.9375rem;
  }
  @media (max-width: 1099px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 768px) and (min-width: 361px) {
    padding: 1rem;
    grid-template-columns: repeat(2, 1fr);
    & > *:nth-child(odd):last-child {
      grid-column: span 2;
      justify-self: center;
    }
  }
  @media (max-width: 360px) {
    grid-template-columns: repeat(1, 1fr);
    place-items: center;
  }

  @media (max-width: 430px) {
    gap: 16px;
    padding: 0.5rem 1rem 1rem 1rem;
  }
`;

const InsuranceImageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  border: ${(props) => (props.onClickModal ? "none" : "1px solid #ececec")};
  padding: 1rem 0rem;
  cursor: ${(props) => (props.onClickModal ? "pointer" : "default")};
  border-radius: 10px;
  background-color: ${(props) => (props.onClickModal ? "#f0f7f4" : "#ffffff")};
  max-width: 286px;
  max-height: 200px;

  justify-content: center;
  p {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: 0em;
    text-align: center;
    margin: 1rem 0 0;
    color: #484848;
    width: 97%;
  }
  @media (max-width: 1300px) {
    p {
      width: 82%;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    max-width: 175px;
    padding: 0.35rem 2rem 0.35rem;
    p {
      font-size: 20px;
      line-height: 28px;
      margin: 5px 0 0 0;
      width: 100%;
    }
    img {
      width: 50px;
      height: 50px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    max-height: auto;
    max-width: auto;
    padding: 0.35rem 2rem 0.35rem;
    p {
      font-size: 20px;
      line-height: 28px;
      margin: 5px 0 0 0;
      width: 100%;
    }
    img {
      width: 50px;
      height: 50px;
    }
  }
  @media (max-width: 768px) {
    padding: 1rem 0rem;
    img {
      height: 34.5px;
      width: 34.5px;
    }
    p {
      font-size: 16px;
      line-height: 22px;
      width: 90%;
    }
  }

  @media (max-width: 430px) {
    height: 100px;
    width: 152px;
    justify-content: center;
  }
  @media (max-width: 360px) {
    width: 100%;
  }
`;
const InsuranceModalSectionWrapper = styled.div`
  padding: 0 0 0.9375rem;
  max-width: 1440px;
  margin: 16px auto 0 auto;
  @media (max-width: 1600px) {
    padding: 1rem 2rem 0.625rem;
  }
  @media (max-width: 1450px) {
    padding: 4rem 5rem 0.9375rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0rem 3.125rem 0.625rem;
    margin: 10px auto 0 auto;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0rem 3.125rem 0.625rem;
    margin: 10px auto 0 auto;
  }
  @media (max-width: 1024px) {
    padding: 1rem 1rem 0.5rem;
  }
  @media (max-width: 768px) {
    padding: 0rem 1rem;
    margin: 0;
  }
`;
const InsuranceMainSection = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: ${(props) => (props.displayMsg ? "end" : " space-between")};
  img {
    width: 20px;
  }
  @media (max-width: 768px) {
    flex-direction: column-reverse;
    h3 {
      margin: ${(props) => (props.formContent ? "-18px 0 0" : "0.5rem 0")};
      width: 98%;
    }
    img {
      width: 12px;
    }
  }
`;
const InsuranceheaderSection = styled.div`
  // h3 {
  //   font-family: "Lato-Regular";
  //   font-size: 32px;
  //   font-weight: 600;
  //   line-height: 38px;
  //   letter-spacing: 0.035em;
  //   text-align: left;
  //   color: #3d3d3d;
  //   margin: 0;
  // }
  // p {
  //   font-family: "Lato-Regular";
  //   font-size: 20px;
  //   font-weight: 400;
  //   line-height: 24px;
  //   letter-spacing: 0.035em;
  //   text-align: left;
  //   color: #3d3d3d;
  // }
  // @media (max-width: 768px) {
  //   h3 {
  //     font-family: "Lucida-Regular";
  //     font-weight: 400;
  //     font-size: 20px;
  //     line-height: 24px;
  //     margin: ${(props) => (props.insuranceContent ? "1.25rem 0 0" : "0")};
  //     width: 100%;
  //   }
  //   p {
  //     font-size: 16px;
  //     line-height: 28px;
  //   }
  // }
`;
const InsuranceImageSection = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-gap: 1.5rem;
  margin: 1.375rem 2rem 0 0;
  place-items: center;
  div {
    width: 150px;
  }
  @media screen and (max-width: 1199px) and (min-width: 768px) {
    margin: 2.5rem 2rem 0 0;
  }
  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    margin: 1.5rem 0 0;
    grid-gap: 1rem;
    img {
      // border: 1px solid #dfdfdf;
      border-radius: 10px;
    }
  }
  @media (max-width: 340px) {
    grid-template-columns: repeat(1, 1fr);
    grid-gap: 1.5rem;
  }
`;

const InsuranceCloseSection = styled.div`
  cursor: pointer;
  margin-top: 10px;
  z-index: 1;
  @media (max-width: 768px) {
    display: flex;
    justify-content: flex-end;
    width: 100%;
  }
`;
const InsuranceModalWidthWrapper = styled.div`
  max-width: 1440px;
  margin: 0px auto 0 auto;
  @media screen and (max-width: 1300px) {
    .ReactModal__Overlay--after-open {
      max-width: 80% !important;
    }
  }
  @media screen and (max-width: 768px) {
    .ReactModal__Overlay--after-open {
      max-width: 50% !important;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 0px auto 0 auto;
  }
`;

const InsuranceImagesWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 2rem 2rem 0 2rem;

  @media screen and (max-width: 1024px) {
    padding: 2rem 1rem 0 1rem;
    justify-content: center;
    .insurance-image {
      margin: 20px;
    }
  }
`;

export {
  InsuranceSectionWrapper,
  InsuranceImageWrapper,
  InsuranceModalSectionWrapper,
  modalStyle,
  InsuranceheaderSection,
  InsuranceMainSection,
  InsuranceImageSection,
  InsuranceCloseSection,
  InsuranceModalWidthWrapper,
  InsuranceImagesWrapper,
};
