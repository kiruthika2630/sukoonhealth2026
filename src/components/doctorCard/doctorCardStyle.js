import styled from "styled-components";

import Varsha from "../../images/doctors/varsha.png";
import { FlexContainer } from "../../styles/commonStyle";
import variables from "../../styles/variables";

const DoctorCardWrapper = styled(FlexContainer)`
  background: ${(props) => (props.bg ? `url(${props.bg})` : `url(${Varsha})`)}
    no-repeat;
  box-shadow: 0px 0px 9px rgba(0, 0, 0, 0.25);
  border-radius: 12px;
  height: 426px;
  width: 303px;
  background-position: center;
  position: relative;
  align-items: flex-end;
  ${(props) =>
    props.widthChange &&
    `
  margin:0 1rem;
  `}
  @media (max-width: 1024px) {
    width: 250px;
    margin: 1rem 0;
  }
  // @media (max-width: 768px) {
  //   width: auto;
  // }
`;
const DoctorCardTextWrapper = styled.div`
  background: linear-gradient(
    181.2deg,
    rgba(0, 0, 0, 0) 8.37%,
    rgba(0, 0, 0, 0.66) 59.07%
  );
  width: 100%;
  border-radius: 0 0 12px 12px;
  padding: 1rem;
  text-align: left;
`;
const DoctorCardTitle = styled.h5`
  font-family: "Lato-Bold";
  font-style: normal;
  font-weight: 700;
  font-size: 24px;
  line-height: 159.3%;
  letter-spacing: 0.02em;
  margin: 0 0 0.5rem 0;
  color: ${variables.colors.light};
`;
const DoctorCardSubTitle = styled.label`
  font-family: "Lato-Regular";
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  display: block;
  line-height: 159.3%;
  letter-spacing: 0.02em;
  color: ${variables.colors.light};
`;

const SubLabel = styled(DoctorCardSubTitle)`
  font-weight: 300;
  font-family: "Lato-Thin";
  font-size: 14px;
`;
const ModalWrapper = styled.div`
  display: flex;
  flex-direction: column;
  // position: relative;
  // img {
  //   width: 40px;
  //   height: 40px;
  //   cursor: pointer;
  // }
  @media (max-width: 680px) {
    overflow: scroll;
    max-height: 85vh;
  }
`;
const ModalFirstWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  .image-container {
    position: relative;
    // object-fit: contain;
    padding: 0 1rem 0 0;
    cursor: auto;
  }
  @media (max-width: 768px) {
    flex-direction: row;
  }
  @media (max-width: 680px) {
    flex-direction: column;
  }
  @media (max-width: 430px) {
    .image-container {
      // width: 100%;
      // height: 260px;
      padding: 0;
      img {
        object-fit: contain;
      }
    }
  }
`;
const ModalTextWrapper = styled.div`
  // padding: 0 2rem;
  p {
    font-family: "Lato";
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: 0em;
    text-align: left;
    color: #272727;
    margin: 0 0 1rem;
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

  p:nth-child(2) {
    max-height: 175px;
    overflow: auto;
    width: 96%;
    ::-webkit-scrollbar {
      width: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #f1f1f1;
    }
    ::-webkit-scrollbar-thumb {
      background: #888;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #555;
    }
  }
  @media (max-width: 430px) {
    p {
      font-size: 18px;
      span {
        font-size: 18px;
      }
    }
  }
  @media (max-width: 430px) {
    padding: 0;
    P {
      font-size: 15px;
      line-height: 20px;
      letter-spacing: 0em;
      text-align: left;
      span {
        font-size: 13px;
        line-height: 18px;
      }
    }
  }
`;
const ModalSecondWrapper = styled.div`
  h5 {
    font-family: "Lato-Bold";
    font-size: 28px;
    font-weight: 700;
    line-height: 36px;
    letter-spacing: 0em;
    text-align: left;
    margin: 2rem 0 1rem;
    color: #263238;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 18px;
    font-weight: 400;
    line-height: 30px;
    letter-spacing: -0.01em;
    text-align: left;

    max-height: 25vh;
    overflow: scroll;
    color: #263238;
  }
  @media (max-width: 768px) and (min-width: 680px) {
    p {
      max-height: 20vh;
    }
  }
  @media (max-width: 680px) {
    p {
      max-height: fit-content !important;
    }
  }
  @media (max-width: 430px) {
    h5 {
      font-size: 16px;
      line-height: 20px;
      margin: 1.5rem 0 1rem;
    }
    p {
      font-size: 12px;
      line-height: 22px;
      letter-spacing: -0.01em;

      color: #263238;
    }
  }
`;

const CardCloseDoctor = styled.img`
  position: absolute;
  top: -1rem;
  width: 40px;
  height: 40px;
  cursor: pointer;
  right: -1rem;
  // align-self: end;
  @media (max-width: 768px) {
    width: 28px !important;
    height: 28px !important;
    top: -0.5rem;
    right: -0.5rem;
  }
`;
const CusModalStyle = {
  overlay: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    // transition: "all 2s",
    zIndex: "33333",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    maxWidth: "1440px",
    margin: "auto",
  },
  content: {
    background: "#F5F5F5",
    boxShadow: "0px 0px 9px rgba(0, 0, 0, 0.25)",
    borderRadius: "8px",
    maxWidth: "1240px",
    position: "static",
    maxHeight: "92vh",
    padding: "2rem",
    boxSizing: "border-box",
  },
};
const ModalImage = styled.img`
  display: ${(props) => (props.loaded ? "block" : "none")};
`;

const DoctorImageDetailView = styled.img`
  width: 250px !important;
  height: 100% !important;
`;
export {
  DoctorCardWrapper,
  DoctorImageDetailView,
  DoctorCardTextWrapper,
  DoctorCardSubTitle,
  DoctorCardTitle,
  SubLabel,
  ModalWrapper,
  ModalFirstWrapper,
  ModalSecondWrapper,
  CusModalStyle,
  ModalTextWrapper,
  CardCloseDoctor,
  ModalImage,
};
