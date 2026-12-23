import styled, { css } from "styled-components";
import DetailsBack from "../../images/getInTouch/back-bg.png";
import FooterStyle from "../footer/footerStyle";

const TouchImageWrapper = styled.section`
  height: fit-content;
  > img {
    width: -webkit-fill-available;
  }
  @media (max-width: 768px) {
    > img {
      display: none;
    }
  }
`;

const FormAndDetailContainer = styled.div`
  background: rgba(74, 103, 82, 0.1);
  width: 100%;
  position: relative;
  display: flex;
  z-index: 0;
  align-items: start;
  @media (max-width: 768px) {
    flex-direction: column-reverse;
  }
`;
const DetailsContainer = styled.div`
  width: 50%;
  padding: 2rem 3rem;
  z-index: 1;
  @media screen and (max-width: 1199px) {
    padding-bottom: 1rem;
  }
  @media (max-width: 768px) {
    width: -webkit-fill-available;
    padding: 2rem 1rem 0.3rem;
  }
`;
const DetailsTitle = styled.h1`
  font-family: "Lucida-Bold";
  font-weight: 700;
  font-size: 48px;
  line-height: 51px;
  letter-spacing: -0.01em;
  text-align: left;
  margin-bottom: 1rem;
  color: rgba(51, 27, 59, 1);
`;
const GetInTouchText = styled(FooterStyle.FooterText)`
  margin: 0;
  > div {
    color: rgba(38, 50, 56, 1);
    font-size: 22px;
    line-height: 32px;
    &:first-child {
      padding: 0;
    }
    a {
      color: rgba(38, 50, 56, 1);
      text-decoration: none;
      &:hover {
        color: rgba(38, 50, 56, 1);
        text-decoration: underline;
      }
      &:visited {
        color: rgba(38, 50, 56, 1);
      }
    }
  }
  @media (max-width: 1199px) {
    margin: 0 0 14px;
  }
  @media (max-width: 1024px) {
    justify-content: start;
    flex-direction: column;
    align-items: start;
    > div {
      font-size: 22px;
      line-height: 32px;
    }
  }
  @media screen and (max-width: 768px) {
    margin-bottom: 20px;
    gap: 10px;
    > div {
      font-size: 18px;
      line-height: 28px;
    }
  }
`;
const FooterImageWrapper = styled.div`
  .gatsby-image-wrapper-constrained {
    vertical-align: middle !important;
  }
`;
const AddressTitles = styled.div`
  a {
    font-family: "Lato-Bold";
    font-size: 24px;
    font-weight: 700;
    line-height: 36px;
    letter-spacing: 0.025em;
    text-align: left;
    text-decoration: underline;
    color: #13443e;
    font-weight: 700;
    &:hover {
      text-decoration: underline;
    }
    &:visited {
      color: #13443e;
    }
  }
  @media screen and (max-width: 1199px) {
    a {
      font-size: 22px;
      line-height: 32px;
    }
  }
  @media (max-width: 768px) {
    a {
      font-size: 18px;
      line-height: 28px;
    }
  }
`;
const AddressDetails = styled.span`
  font-family: "Lato-Regular";
  font-size: 24px;
  color: rgb(101, 101, 101);
  font-weight: 400;
  line-height: 36px;
  letter-spacing: 0em;
  @media screen and (max-width: 1199px) {
    font-size: 22px;
    line-height: 32px;
  }
  @media (max-width: 768px) {
    font-size: 18px;
    line-height: 28px;
  }
`;
const AddressContainer = styled.div`
  margin-bottom: 1.5rem;
`;
const BackBgImage = styled.div`
  background: url(${DetailsBack}) no-repeat;
  position: absolute;
  height: 221px;
  width: 403px;
  bottom: 0;

  @media (max-width: 768px) {
    width: 0%;
  }
`;
const FormWrapper = styled.div`
  margin: 3.5rem 2rem;
  width: 50%;
  align-items: center;
  display: flex;
  @media (max-width: 768px) {
    display: block;
    width: -webkit-fill-available;
    margin: 3.5rem 1rem 0;
  }
`;
const FormContainer = styled.div`
  background: #fff;
  padding: ${(props) => (props.padding ? props.padding : "1.5rem")};
  text-align: center;
  overflow-y: scroll;
  overflow-x: hidden;

  ${(props) =>
    props.maxHeight &&
    css`
      max-height: 80vh;
    `}
`;
const DisabledButton = styled.div`
  opacity: ${(props) => (props.errorFound ? "0.5" : "1")};
`;
export {
  TouchImageWrapper,
  FormAndDetailContainer,
  DetailsTitle,
  DetailsContainer,
  FooterImageWrapper,
  GetInTouchText,
  AddressTitles,
  AddressDetails,
  AddressContainer,
  BackBgImage,
  FormContainer,
  FormWrapper,
  DisabledButton,
};
