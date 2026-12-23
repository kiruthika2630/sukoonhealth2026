import styled, { css } from "styled-components";

import {
  FlexAlignJustifyBetweenContainer,
  FlexAlignJustifyCenterContainer,
} from "../../styles/commonStyle";
import { AccordionItemPanel } from "react-accessible-accordion";
import PlusIcon from "../../images/faq/plus.png";
import CloseIcon from "../../images/faq/xmark.png";
import DownArrow from "../../images/faq/downArrow.svg";
import UpArrow from "../../images/faq/faq-upArrow.png";
import { ViewAllContainer } from "../../newDesignComponents/experts/style";

const FaqContainer = styled.section`
  background: ${(props) =>
    props.newHomepage ? "none" : `rgba(237,240,238,1)`};
  background-position: center;
  padding: ${(props) => {
    if (props.$embedInParent) return "0";
    return props.locationProp
      ? "0rem 2rem 2rem"
      : props.newHomepage
      ? "0rem 2rem"
      : "0";
  }};
  display: inline-block;
  position: relative;
  width: 100%;
  box-sizing: border-box;
  vertical-align: middle;
  overflow: hidden;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: ${({ disorderPage, $embedInParent }) =>
      $embedInParent
        ? "0"
        : disorderPage
        ? "0px 32px 32px 32px"
        : "0px 32px 0 32px"};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: ${({ disorderPage, $embedInParent }) =>
      $embedInParent
        ? "0"
        : disorderPage
        ? "0px 32px 32px 32px"
        : "0px 32px 0 32px"};
  }
  @media (max-width: 1024px) {
    background: none;
  }
  @media (max-width: 768px) {
    padding: ${(props) => {
      if (props.$embedInParent) return "0";
      return props.blog
        ? "2rem 0 0 0"
        : props.newHomepage
        ? "0rem 0 0 0"
        : "2rem 0 0 0";
    }};
  }
`;

const StyledAccordionItemPanel = styled(AccordionItemPanel)`
  padding: 0 0px;
  animation: fadein 0.35s ease-in;
  font-size: ${(props) => (props.newHomepage ? "18px" : "14px")};
  p {
    font-size: ${(props) => (props.newHomepage ? "20px" : "14px")};
    color: ${(props) => (props.newHomepage ? "rgba(39,39,39,1)" : "#000")};
    line-height: 30px;
    margin: ${(props) => (props.newHomepage ? "0 0rem 1rem" : "1rem 0")};
    @media screen and (max-width: 1199px) {
      font-size: 18px;
      line-height: 32px;
    }
    @media screen and (max-width: 768px) {
      font-size: 16px;
      line-height: 24px;
    }
  }
  ol li {
    font-size: 20px;
    line-height: 30px;
    color: #272727;
    @media screen and (max-width: 1199px) {
      font-size: 18px;
      line-height: 32px;
    }
    @media screen and (max-width: 768px) {
      font-size: 16px;
      line-height: 24px;
    }
  }
  ol li:not(:last-child) {
    margin-bottom: 1rem;
  }
  ul li {
    list-style: disc !important;
  }
  ul li {
    font-size: 20px;
    line-height: 30px;
    color: #272727;
    @media screen and (max-width: 1199px) {
      font-size: 18px;
      line-height: 32px;
    }
    @media screen and (max-width: 768px) {
      font-size: 16px;
      line-height: 24px;
    }
  }
  ul li:not(:last-child) {
    margin-bottom: 1rem;
  }
  a {
    text-decoration: underline;
    color: rgb(19, 68, 62);
    font-weight: 700;
  }
  a:hover {
    color: rgb(19, 68, 62);
  }
  a:visited {
    color: rgb(19, 68, 62);
  }
  ul {
    padding: 0 2rem !important;
  }
  @media (max-width: 1199px) {
    p {
      font-size: 18px;
      line-height: 32px;
    }
  }
  @media (max-width: 1024px) {
    padding: 0 20px;
    p {
      font-size: 18px;
      line-height: 28px;
      margin: ${(props) => (props.newHomepage ? "0.25rem 0 1rem" : "1rem 0")};
    }
  }
  @media (max-width: 768px) {
    padding: 0 20px;
    p {
      font-size: 16px;
      line-height: 30px;
      margin: ${(props) => (props.newHomepage ? "1rem 0" : "1rem 0")};
    }
  }
`;
const FaqMainSection = styled(FlexAlignJustifyBetweenContainer)`
  align-items: ${(props) => (props.newHomepage ? "flex-start" : "flex-start")};
  padding: ${(props) => {
    if (props.$embedInParent) return "0";
    return props.newHomepage ? "0rem 3rem 0" : "5rem 0 0 0";
  }};
  justify-content: ${(props) =>
    props.$embedInParent
      ? "flex-start"
      : props.newHomepage
      ? "space-around"
      : "space-between"};
  position: relative;
  max-width: ${(props) => (props.$embedInParent ? "none" : "1440px")};
  margin: ${(props) => (props.$embedInParent ? "0" : "0 auto")};
  width: ${(props) => (props.$embedInParent ? "100%" : "auto")};
  flex-direction: ${(props) => (props.newHomepage ? "column" : "row")};

  @media (max-width: 1199px) and (min-width: 992px) {
    padding: ${(props) => {
      if (props.$embedInParent) return "0";
      return props.newHomepage ? "0.5rem 18px 0" : "5rem 0 0";
    }};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: ${(props) => {
      if (props.$embedInParent) return "0";
      return props.newHomepage ? "16px 18px 0" : "5rem 0 0";
    }};
  }

  @media (max-width: 1530px) {
    margin: ${(props) => {
      if (props.$embedInParent) return "0";
      return props.newHomepage ? "0 auto" : "0 4rem";
    }};
  }
  @media (max-width: 1024px) {
    flex-direction: column;
    align-items: ${(props) =>
      props.$embedInParent ? "stretch" : "center"};
    padding-top: 0;
  }
  @media (max-width: 768px) {
    padding: ${(props) => {
      if (props.$embedInParent) return "0";
      return props.newHomepage ? " 0 1rem" : "0";
    }};
    margin: ${(props) => {
      if (props.$embedInParent) return "0";
      return props.newHomepage ? "0 auto" : "0 1rem";
    }};
  }
`;
const FaqAccordionSection = styled.section`
  background-color: #fff;
  height: ${(props) => (props.newHomepage ? "auto" : "453px")};
  overflow-y: auto;
  width: ${(props) => (props.newHomepage ? "100%" : "550px")};
  margin: ${(props) => (props.$embedInParent ? "0" : "auto")};
  align-self: ${(props) =>
    props.$embedInParent ? "stretch" : "auto"};
  .accordion {
    border: ${(props) =>
      props.newHomepage ? "none" : "1px solid rgba(0, 0, 0, 0.1)"};
  }
  .accordion__button {
    color: ${(props) => (props.newHomepage ? "#13443e" : "#444")};
    font-family: "Lato-Regular";
    font-weight: ${(props) => (props.newHomepage ? 700 : 400)};
    font-size: ${(props) => (props.newHomepage ? "20px" : "18px")};
    padding: ${(props) =>
      props.newHomepage ? "2rem 0" : "16px 20px 16px 20px"};
    line-height: 24px;
  }
  .accordion__button:after {
    content: "";
    transform: rotate(0deg) !important;
    border-bottom: none !important;
    border-right: none !important;
    background-image: ${(props) =>
      props.newHomepage ? `url(${DownArrow})` : `url(${PlusIcon})`};
    background-size: contain;
    background-repeat: no-repeat;
    width: 23px;
    height: 12px;
    background-position: center;
  }
  .accordion__button[aria-expanded="true"]::after,
  .accordion__button[aria-selected="true"]::after {
    content: "";
    background-image: ${(props) =>
      props.newHomepage ? `url(${UpArrow})` : `url(${CloseIcon})`} !important;
    background-size: contain;
    background-repeat: no-repeat;
    font-size: 40px;
  }
  @media (max-width: 1250px) {
    width: 100%;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    .accordion__button {
      font-weight: 500;
      font-size: ${(props) => (props.newHomepage ? "18px" : "18px")};
      padding: ${(props) =>
        props.newHomepage ? "38px 0 24px" : "16px 20px 16px 16px"};
      line-height: 24px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    .accordion__button {
      font-weight: 500;
      font-size: ${(props) => (props.newHomepage ? "18px" : "18px")};
      padding: ${(props) =>
        props.newHomepage ? "48px 0 24px" : "16px 20px 16px 0"};
      line-height: 24px;
    }
  }
  @media (max-width: 1024px) {
    top: 0;
    height: auto;
    width: 100%;
    position: relative;
    .accordion__button {
      flex-direction: row !important;
    }
  }
  @media (max-width: 768px) {
    .accordion__button {
      font-size: 16px !important;
      padding: ${(props) =>
        props.newHomepage ? "22px 14px !important" : "22px 20px !important"};
      line-height: 22px !important;
    }
    .accordion__button:after {
      width: 18px;
      height: 18px;
      background-position: bottom;
    }
  }
  @media (max-width: 425px) {
    .accordion__button:after {
      min-width: 18px;
      max-width: 18px;
    }
  }
`;

export const FaqContain = styled.div`
  ${(props) =>
    props.bottomLine &&
    css`
      div:first-child {
        border-bottom: none !important;
      }
    `}
`;

const FaqAccordionButton = styled.button`
  color: #444;
  cursor: pointer;
  padding: 22px 8px;
  text-align: left;
  line-height: 22px;
  border: 1px solid #d7def0;
`;
const FaqContentMain = styled.div`
  top: 0px;
  left: 0;
  @media (max-width: 1024px) {
    display: flex;
    justify-content: ${(props) => (props.newHomepage ? "start" : "start")};
    width: 100%;
  }
`;
const FaqEyebrow = styled.p`
  margin: 0 0 0.5rem;
  font-family: "Lato-Regular", sans-serif;
  font-size: 0.875rem;
  font-weight: 700;
  color: #272727;
  line-height: 1.3;
  width: 100%;
  text-align: left;
`;

const FaqImageWrapper = styled.div`
  z-index: 0;
  margin-left: -3.35rem;
  @media (max-width: 1024px) {
    display: none;
  }
`;
const AccordionWrapper = styled.div`
  margin: ${(props) => {
    if (props.$embedInParent) return "0";
    return props.newHomepage ? "0rem 0rem 0" : "1rem 1rem 0";
  }};
  align-items: flex-start;
  width: ${(props) => (props.$embedInParent ? "100%" : "auto")};
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: ${(props) => {
      if (props.$embedInParent) return "0";
      return props.newHomepage ? "-12px 0 0" : "1rem 1rem 0";
    }};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: ${(props) => {
      if (props.$embedInParent) return "0";
      return props.newHomepage ? "-12px 0 0" : "1rem 1rem 0";
    }};
  }
  @media (max-width: 1024px) {
    margin: 0;
    width: 100%;
  }
`;
const FaqFooter = styled.div`
  position: absolute;
  bottom: 0;
  left: -2rem;
  @media (max-width: 1024px) {
    display: none;
  }
`;
const ViewMoreSection = styled(FlexAlignJustifyCenterContainer)`
  margin: 2rem 0 1rem 0;
`;
const FaqContentDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: ${(props) => (props.$embedInParent ? "flex-start" : "center")};
  width: ${(props) => (props.$embedInParent ? "100%" : "auto")};

  @media (max-width: 768px) {
    div {
      p {
        margin: 0;
      }
    }
    h2 {
      text-align: left;
      font-size: 24px !important;
      line-height: 32px !important;
    }
    padding-left: 0rem;
  }
`;
const AccordionSectionWrapper = styled.div`
  width: 100%;
  margin: 1.25rem 0 0;
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 100%;
    margin: 2.25rem 0 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    width: 100%;
  }
  @media (max-width: 1024px) {
    width: 100%;
  }
  @media (max-width: 768px) {
    margin: 1.25rem 0 0;
  }
`;
const ViewAllFaq = styled(ViewAllContainer)`
  width: 100%;
  padding: ${({ disorderPage }) =>
    disorderPage ? "0rem 0 0.75rem" : "2.5rem 0 0.75rem"};
  a {
    gap: ${(props) => (props.disorderPage ? "15px" : "0px")};
    color: #272727;
    img {
      filter: unset;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 12px 0 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 12px 0 0;
  }
  @media (max-width: 1024px) {
    padding: 1rem 0;
    margin: 1rem 0;
  }
  @media (max-width: 768px) {
    padding: 0;
    margin: ${({ disorderPage }) =>
      disorderPage ? "0rem" : "1rem 0 1.875rem"};
    display: flex;
    font-size: 16px;
    a {
      display: flex;
      align-items: center;
      div {
        margin: 0;
        img {
          width: 20px;
        }
      }
    }
  }
`;
export {
  FaqContainer,
  FaqMainSection,
  FaqAccordionSection,
  FaqAccordionButton,
  FaqContentMain,
  FaqFooter,
  ViewMoreSection,
  FaqContentDiv,
  FaqEyebrow,
  FaqImageWrapper,
  StyledAccordionItemPanel,
  AccordionWrapper,
  AccordionSectionWrapper,
  ViewAllFaq,
};
