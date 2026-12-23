import styled, { css } from "styled-components";

import { FlexAlignJustifyBetweenContainer } from "../../styles/commonStyle";

import variables from "../../styles/variables";

const { colors } = variables;
export const BookContainer = styled.div`
  width: auto;
  max-height: 693px;
  background: #f0f7f4;
  padding: 1rem 5rem 2rem;
  > div {
    max-width: 1440px;
    margin: 0 auto;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2.5rem 50px 2.5rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2.5rem 50px 2.5rem;
  }
  @media (max-width: 768px) {
    padding: 1.875rem 2rem;
    border-radius: 10px;
  }
  @media (max-width: 768px) {
    padding: 1.875rem 1.5rem;
    border-radius: 10px;
  }
  @media (max-width: 768px) {
    margin: 0rem 0rem 1.875rem !important;
    padding: 2rem 1rem 1rem !important;
    button {
      margin: 1rem 0;
    }
  }
`;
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
    maxWidth: "740px",
    position: "static",
    maxHeight: "92vh",
    padding: "2rem",
    boxSizing: "border-box",
    border: "1px solid #E0E0E0",
  },
};

const ModalHeaderSection = styled(FlexAlignJustifyBetweenContainer)`
  align-items: flex-start;
  > h2 {
    margin: 0 0 2rem 0;
    font-family: "Accanthis-Bold";
    font-style: normal;
    font-weight: 700;
    font-size: 40px;
    line-height: 106.3%;
    letter-spacing: -0.01em;
    color: ${colors.textColor};
  }
`;
const ModalContentSection = styled.div`
  width: 100%;
  text-align: center;
  height: 100%;
  overflow-y: scroll;
  margin-top: ${(props) => (props.btnStyle ? "2.5rem" : "2rem")};
  button {
    font-size: 20px;
    line-height: 24px;
    padding: ${(props) => (props.btnStyle ? "9px 23px;" : "1.5rem 3.5rem")};
    margin: ${(props) => (props.btnStyle ? "1.063rem 0 0" : "0")};
    &:hover {
      background-color: #13443e;
      color: #fff;
      box-shadow: rgba(33, 33, 33, 0.6) 0px 0px 11px;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    button {
      line-height: 22px;
      font-size: 18px;
      padding: ${(props) =>
        props.btnStyle ? "0.688rem 0.875rem" : "1.5rem 3.5rem"};
      margin: ${(props) =>
        props.btnStyle ? "12px 0 0 " : props.blogPage ? "0" : "48px 0 0"};
    }
    margin-top: ${(props) => (props.btnStyle ? "2.25rem" : "2rem")};
    height: 100%;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    button {
      line-height: 20px;
      font-size: 20px;
      padding: ${(props) =>
        props.btnStyle ? "0.688rem 0.875rem" : "1.5rem 3.5rem"};
      margin: ${(props) =>
        props.btnStyle ? "12px 0 0 " : props.blogPage ? "0" : "48px 0 0"};
    }
    margin-top: ${(props) => (props.btnStyle ? "2.25rem" : "2rem")};
    height: 100%;
  }
  @media (max-width: 768px) {
    button {
      font-size: 16px !important;
      line-height: 20px !important;
    }
  }
  @media (max-width: 768px) {
    height: 100%;
    margin-top: 1rem;
    > form {
      button {
        width: 100%;
        font-size: 14px;
      }
    }
  }
  @media (max-width: 768px) {
    > form {
      button {
        padding: 0.7rem 1.5rem;
      }
    }
  }
`;
const SuccessModalContentWrapper = styled.div`
text-align: center;
}
  p {
    font-family: "Accanthis-Regular";
    font-style: normal;
    font-size: 32px;
    line-height: 106.3%;
    letter-spacing: -0.01em;
    color: ${colors.textColor};
    @media (max-width: 768px) {
      font-size: 16px;
    }

    > span {
      display: none;
    }
  }
`;

const FormLabel = styled.label`
  font-family: "Lato-Regular";
  font-style: normal;
  font-weight: 400;
  font-size: 18px;
  margin-bottom: ${(props) => (props.labelHeight ? "0" : "0.5rem")};
  line-height: 28px;
  display: block;
  text-align: left;
  color: #515151;
  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 24px;
    padding: 0 0 0.45rem;
  }
`;
const FormInput = styled.input`
  background: ${(props) => (props.bg ? props.bg : "#FFFFFF")};
  border: 1px solid #d2d2d2 !important;
  min-width: 484px;
  height: 36px;
  border-radius: 5px;
  padding: 0.69rem 1rem;
  font-family: "Lato-Regular";
  font-style: normal;
  font-weight: 400;
  font-size: 18px;
  line-height: 28px;
  color: ${(props) => (props.color ? props.color : "#c0c0c0")};
  border: 0px;
  outline: none;

  &:-webkit-autofill {
    background-color: #d2d2d2 !important;
    -webkit-box-shadow: 0 0 0 50px white inset;
  }

  ::placeholder {
    color: #c0c0c0;
    font-family: "Lato-Regular";
    font-weight: 400;
    font-size: 16px;
    opacity: 1; /* Firefox */
  }

  :-ms-input-placeholder {
    /* Internet Explorer 10-11 */
    // color: #c0c0c0;
    color: black;
    font-family: "Lato-Regular";
    font-weight: 400;
    font-size: 16px;
  }

  ::-ms-input-placeholder {
    /* Microsoft Edge */
    // color: #c0c0c0;
    color: black;
    font-family: "Lato-Regular";
    font-weight: 400;
    font-size: 16px;
  }
  @media (max-width: 768px) {
    font-size: 14px;
    width: -webkit-fill-available;
  }
  @media (max-width: 768px) {
    padding: 0.3rem 0.5rem;
  }
`;
const FormField = styled.div`
  margin-bottom: 1.5rem;
  text-align: left;
  width: ${(props) => (props.blogPage ? "100%" : "39.9%")};

  display: flex;
  flex-direction: column;
  gap: 8px;

  input {
    width: -moz-available;
  }

  svg {
    fill: #272727 !important;
  }
  ${(props) => (props.positionChange === "leftside2" ? "display:none;" : "")}
  ${(props) => (props.positionChange === "rightside2" ? "display:none;" : "")}
  > span {
    text-align: left;
    display: block;
  }
  .css-13cymwt-control {
    width: auto;
    padding: 0 12px 0 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin-bottom: ${(props) => (props.btnStyle ? "22px" : "24px")};
    width: 43.5%;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin-bottom: ${(props) => (props.btnStyle ? "22px" : "24px")};
  }

  @media (max-width: 767px) {
    margin-bottom: 0.5rem;
    .css-13cymwt-control {
      width: auto;
    }
  }
  @media (max-width: 768px) {
    width: 100%;
    margin-bottom: 0.75rem;
    display: block;
    ${(props) => (props.positionChange === "leftside1" ? "display:none;" : "")}
    ${(props) => (props.positionChange === "leftside2" ? "display:block;" : "")}

   ${(props) => (props.positionChange === "rightside1" ? "display:none;" : "")}
    ${(props) =>
      props.positionChange === "rightside2" ? "display:block;" : ""}
  }
`;
const FormError = styled.span`
  color: red;
  font-size: 12px;
`;
const FormSuccess = styled.span`
  color: #13443e;
  font-size: 12px;
`;

const FormtextArea = styled(FormInput).attrs({ as: "textarea" })`
  resize: none;
  max-height: 138.16px;
  max-width: 95%;
  min-width: 95%;

  @media (max-width: 768px) {
    min-width: auto;
  }
`;

export const FormFieldWrapper = styled.div`
  display: ${(props) => (props.blogPage ? "block" : "flex")};
  justify-content: space-between;
  margin-bottom: 0;
  &:first-child {
    margin-bottom: 1.625rem;
  }
  ${css`
    .css-1xc3v61-indicatorContainer {
      > svg {
        height: 24px;
        width: 24px;
      }
    }
    .css-t3ipsp-control {
      > svg {
        height: 24px;
        width: 24px;
      }
    }
  `}

  @media (max-width: 768px) {
    display: block;
    margin: 0;
    &:first-child {
      margin-bottom: 0.5rem;
    }
  }
`;
const MaxWidthContainer = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 768px) {
    margin: ${(props) =>
      props.responsiveMargin ? props.responsiveMargin : "0 auto"};
  }
`;
const SuccessPageWrapper = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
`;
const SuccessPageSubWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  img {
    margin: 1rem 0;
  }
  h4 {
    font-family: "Lucida-Regular";
    font-size: 36px;
    font-weight: 400;
    line-height: 42px;
    letter-spacing: 0em;
    text-align: center;
    color: #272727;
    margin: 8px 0;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 28px;
    font-weight: 400;
    line-height: 46px;
    letter-spacing: 0em;
    text-align: center;
    color: #656565;
    margin: 8px 0;
  }
  @media (max-width: 768px) {
    img {
      width: 100px;
    }
    h4 {
      font-size: 22px;
      line-height: 26px;
    }
    p {
      font-size: 18px;
      line-height: 26px;
    }
  }
`;
const SuccessCloseIcon = styled.div`
  display: flex;
  justify-content: end;
`;
export {
  FormLabel,
  FormInput,
  FormField,
  FormError,
  FormtextArea,
  FormSuccess,
};

export {
  modalStyle,
  ModalContentSection,
  ModalHeaderSection,
  SuccessModalContentWrapper,
  MaxWidthContainer,
  SuccessPageWrapper,
  SuccessPageSubWrapper,
  SuccessCloseIcon,
};
