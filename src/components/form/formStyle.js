import styled from "styled-components";

import variables from "../../styles/variables";

const { colors } = variables;

const FormLabel = styled.label`
  font-family: "Lato-Bold";
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  margin-bottom: 0.5rem;
  line-height: 20px;
  display: block;
  text-align: left;
  color: ${colors.dark};
  @media screen and (max-width: 1199px) {
    font-size: 12px;
    line-height: 18px;
  }
  @media (max-width: 768px) {
    font-size: 12px;
    line-height: 18px;
  }
`;
const FormInput = styled.input`
  background: ${(props) => (props.bg ? props.bg : "#EEEEEE")};
  border-radius: 6px;
  padding: ${(props) => (props.padding ? props.padding : "1rem")};
  font-family: "Lato-Regular";
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 28px;
  color: #272727;
  border: 0px;
  width: -webkit-fill-available;
  width: -moz-available;
  outline: none;
  box-shadow: 0px 0px 8.5px 0px rgba(0, 0, 0, 0.05);
  ::placeholder {
    color: ${(props) =>
      props.placeholderColor ? props.placeholderColor : "#C1C1C1"};
    opacity: 1; /* Firefox */
  }

  :-ms-input-placeholder {
    /* Internet Explorer 10-11 */
    color: ${(props) =>
      props.placeholderColor ? props.placeholderColor : "rgba(0, 0, 0, 1)"};
  }

  ::-ms-input-placeholder {
    /* Microsoft Edge */
    color: ${(props) =>
      props.placeholderColor ? props.placeholderColor : "rgba(0, 0, 0, 1)"};
  }
  @media (max-width: 600px) {
    font-size: 16px;
  }
`;
const FormField = styled.div`
  margin-bottom: 1.5rem;
  text-align: left;

  input {
    width: -moz-available;
  }
  > span {
    text-align: left;
    display: block;
  }
  @media (max-width: 767px) {
    margin-bottom: 0.75rem;
  }
`;
const FormError = styled.span`
  color: red;
  font-size: 14px;
`;
const FormSuccess = styled.span`
  color: #13443e;
  font-size: 18px;
  margin: 6px 0 0;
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
export {
  FormLabel,
  FormInput,
  FormField,
  FormError,
  FormtextArea,
  FormSuccess,
};
