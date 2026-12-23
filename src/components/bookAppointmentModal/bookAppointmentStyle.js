import styled from "styled-components";
import { FlexAlignJustifyBetweenContainer } from "../../styles/commonStyle";

import variables from "../../styles/variables";

const { colors } = variables;

const modalStyle = {
  overlay: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    // transition: "all 2s",
    zIndex: "33333",
  },
  content: {
    background: colors.light,
    boxShadow: "0px 0px 24px 0px #00000012",
    border: "1px solid #E0E0E0",
    borderRadius: "10px",
    maxWidth: "740px",
    position: "static",
    maxHeight: "92vh",
    padding: "2rem",
    boxSizing: "border-box",
  },
};

const ModalHeaderSection = styled(FlexAlignJustifyBetweenContainer)`
  align-items: flex-start;
  > h2 {
    margin: 0;
    font-family: "Lucida-Bold";
    font-style: normal;
    font-weight: 700;
    font-size: 40px;
    line-height: 106.3%;
    letter-spacing: -0.01em;
    color: ${colors.textColor};
  }
`;
const ModalContentSection = styled.section`
  width: 655px;
  text-align: center;

  @media (max-width: 768px) {
    min-width: -webkit-fill-available;
    width: 50%;
    > form {
      button {
        padding: 0.8rem 1.5rem;
      }
    }
  }
`;
const SuccessModalContentWrapper = styled.div`
  p {
    font-family: "Accanthis-Regular";
    font-style: normal;
    font-size: 32px;
    line-height: 106.3%;
    letter-spacing: -0.01em;
    color: ${colors.textColor};
    margin: 0 0 1rem;
    @media (max-width: 768px) {
      font-size: 16px;
    }

    > span {
      display: none;
    }
  }
`;
const BookAppointmentSubtitle = styled.p`
  margin: 8px 0px;
  font-family: Lato-Regular;
  font-size: 24px;
  color: rgb(101, 101, 101);
  font-weight: 400;
  line-height: 40px;
  letter-spacing: 0em;
`;

export {
  modalStyle,
  ModalContentSection,
  ModalHeaderSection,
  SuccessModalContentWrapper,
  BookAppointmentSubtitle,
};
