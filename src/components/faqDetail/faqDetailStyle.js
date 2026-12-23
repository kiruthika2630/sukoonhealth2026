import styled from "styled-components";
import {
  AccordionItemButton,
  AccordionItemPanel,
} from "react-accessible-accordion";
import DownArrow from "../../images/faq/downArrow.svg";
import UpArrow from "../../images/faq/faq-upArrow.png";

const DetailSectionTextWrapper = styled.div`
  width: 100%;
  padding: 2rem 5rem 0;
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 1024px) {
    width: 95%;
    padding: 2rem 1rem 0;
  }
  @media (max-width: 768px) {
    margin: 0;
    padding: 1rem 1rem 0;
  }
`;
const DetailSearch = styled.div`
  padding: 2.5rem 5rem 0;
  width: 34%;
  @media (max-width: 768px) {
    width: 90%;
    margin: 0;
    padding: 1rem;
  }
`;
const SecondaryTitle = styled.h1`
  font-family: "Accanthis-Bold";
  font-style: normal;
  font-weight: 700;
  font-size: 44px;
  line-height: 51px;
  letter-spacing: -0.01em;
  color: #331b3b;
  margin: 0;
  > span {
    display: block;
    font-family: "Accanthis-Regular";
    font-style: normal;
    font-weight: 400;
  }
`;
const DetailLabel = styled.label`
  font-family: "Lato-Regular";
  font-style: normal;
  font-weight: 500;
  font-size: 18px;
  line-height: 24px;
  color: #000000;
  display: block;
  margin-bottom: 0.5rem;
  @media (max-width: 768px) {
    display: none;
  }
`;

const DetailAccordionWrapper = styled.section`
  max-width: 1440px;
  margin: 2rem auto 0;
  padding: 0 5rem;
  align-items: flex-start;
  @media (max-width: 1024px) {
    margin-top: 1.5rem;
    width: 100%;
    padding: 0;
  }
  @media (max-width: 768px) {
    margin-top: 0;
  }
`;
const DetailAccordionSection = styled.div`
  background-color: #fff;
  .accordion {
    border: none !important;
  }
  .accordion__button:after {
    content: "";
    transform: rotate(0deg) !important;
    border-bottom: none !important;
    border-right: none !important;
    background-image: url(${DownArrow});
    background-size: contain;
    background-repeat: no-repeat;
    width: 23px;
    height: 12px;
    background-position: center;
  }
  .accordion__button[aria-expanded="true"]::after,
  .accordion__button[aria-selected="true"]::after {
    content: "";
    background-image: url(${UpArrow}) !important;
    background-size: contain;
    background-repeat: no-repeat;
    font-size: 40px;
  }
  .accordion__button {
    p {
      font-family: "Lato-Regular";
      font-size: 24px;
      font-weight: 400;
      line-height: 32px;
      color: #000000;
      margin: 0 0 5px;
    }
    @media screen and (max-width: 1199px) {
      p {
        margin: 0 0 5px;
      }
      font-size: 20px;
      line-height: 28px;
    }
    @media (max-width: 768px) {
      p {
        font-size: 16px;
        line-height: 22px;
        padding: 0;
      }
    }
  }
  @media (max-width: 1024px) {
    top: 0px;
    width: 95%;
    position: relative;
    padding: 0px 1rem;
    margin: auto;
    .accordion__button {
      flex-direction: row;
    }
  }
`;
const DetailAccordionItemPanel = styled(AccordionItemPanel)`
  padding: 0 20px;
  animation: fadein 0.35s ease-in;
  p {
    font-family: "Lato-Regular";
    font-size: 18px;
    font-weight: 500;
    line-height: 28px;
    text-align: left;
    color: #3c3c43d9;
    margin: 0;
    a {
      text-decoration: underline;
      color: rgb(19, 68, 62);
      font-weight: 700;
    }
  }
  .faq-question {
    color: #13443e;
    font-weight: 700;
  }
  ul {
    font-size: 18px;
    padding: 0 18px;
    line-height: 25px;
  }
  li {
    margin: 1rem !important;
    list-style: disc !important;
  }
  @media screen and (max-width: 1199px) {
    p {
      font-size: 16px;
      line-height: 24px;
    }
  }
  @media (max-width: 768px) {
    padding: 0 1.25rem;
    p {
      font-size: 14px;
      margin: 0 0 0.5rem 0;
      line-height: 22px;
      padding: 0;
      width: 100%;
    }
    ul {
      font-size: 12px;
      padding: 0;
    }
  }
`;
const DetailAccordionButton = styled(AccordionItemButton)`
  p {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 400;
    line-height: 33.6px;
    color: #000000;
    margin: 0;
  }
  @media (max-width: 768px) {
    p {
      font-size: 18px;
      line-height: 28px;
      padding: 0;
    }
  }
`;
const FaqinvisibleLine = styled.div`
  height: 3px;
  width: 50%;
  background-color: rgba(255, 255, 255, 1);
  margin: 0.5rem;
`;
const FilterSectionWrapper = styled.div`
  padding: 0 5rem;
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 40px 1.5rem 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0px 1.5rem;
  }
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;
const FilterDropDownSection = styled.div`
  display: flex;
  align-items: center;
  .css-pfa1kz-control {
    min-width: 250px;
    max-width: 290px;
    min-height: 60px;
    max-height: 60px;
    margin: 0 0.75rem 0 0;
  }
  .css-aq7ppy-control {
    min-width: 250px;
    max-width: 290px;
    min-height: 60px;
    max-height: 60px;
    margin: 0 0.75rem 0 0;
  }
  .css-1nmdiq5-menu {
    min-width: 250px;
    max-width: 250px;
  }
  @media (max-width: 1024px) {
    flex-direction: column;
    grid-gap: 1rem;
    width: 100%;
    .css-b62m3t-container {
      width: 100%;
    }
    .css-pfa1kz-control {
      min-width: auto;
      max-width: -webkit-fill-available;
      margin: 0;
    }
    .css-aq7ppy-control {
      min-width: auto;
      max-width: -webkit-fill-available;
      margin: 0;
    }
    .css-1nmdiq5-menu {
      min-width: auto;
      max-width: -webkit-fill-available;
      margin: 0;
    }
  }
`;
const NodataFoundWrapper = styled.h5`
  margin: 2rem 0;
  color: #13443e;
  display: flex;
  justify-content: center;
  font-size: 36px;
  font-weight: 700;
  font-family: "Lato-Bold";
  @media (max-width: 768px) {
    font-size: 24px;
  }
`;
const FaqDetailSelect = styled.select`
  min-width: 250px;
  max-width: 290px;
  min-height: 60px;
  max-height: 60px;
  margin: 0px 0.75rem 0px 0px;
  border: none;
  padding: 0 0.5rem;
  ::placeholder {
    color: #c1c1c1;
  }
  &:focus-visible {
    outline: none;
  }
  @media (max-width: 1024px) {
    min-width: auto;
    max-width: -webkit-fill-available;
    margin: 0px;
    width: 100%;
  }
`;
const FaqMinHeight = styled.div`
  min-height: 1885px;
  @media (max-width: 430px) {
    min-height: 1453px;
  }
`;
export {
  DetailAccordionButton,
  DetailAccordionItemPanel,
  DetailAccordionSection,
  DetailAccordionWrapper,
  DetailLabel,
  DetailSearch,
  DetailSectionTextWrapper,
  SecondaryTitle,
  FaqinvisibleLine,
  FilterSectionWrapper,
  FilterDropDownSection,
  NodataFoundWrapper,
  FaqDetailSelect,
  FaqMinHeight,
};
