import styled from "styled-components";
import { StyledAccordionItemPanel } from "../faq/faqStyle";
import ActivitiesFlowerBg from "../../images/facilities/recreational-activities/recreational_flowerBg.png";
import DownArrow from "../../images/faq/downArrow.svg";
import UpArrow from "../../images/faq/faq-upArrow.png";

const ActivitiesMainContainer = styled.section`
  padding: 0rem 0rem 0.5rem;
  display: flex;
  background: url(${ActivitiesFlowerBg}) no-repeat;
  background-position: bottom left;
  flex-direction: column;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 5rem 0rem 1.25rem;
  }
  @media (max-width: 1024px) {
    padding: 0rem 1rem 1.5rem;
    flex-direction: column;
    background: none;
  }
`;
const ActivitiesHeaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: -webkit-fill-available;
  padding: 0 0 0 5.625rem;
  h5 {
    font-family: "Lucida-Semibold";
    font-size: 50px;
    font-weight: 600;
    line-height: 60px;
    letter-spacing: 0em;
    color: #272727;
    margin: 0;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 22px;
    font-weight: 400;
    line-height: 38px;
    letter-spacing: 0em;
    color: #656565;
    width: 85%;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0 0 0 3rem;
    h5 {
      font-size: 32px;
      line-height: 44px;
    }
    p {
      font-size: 22px;
      line-height: 32px;
      width: 82%;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0 0 0 3rem;
    h5 {
      font-size: 32px;
      line-height: 44px;
    }
    p {
      font-size: 22px;
      line-height: 32px;
    }
  }
  @media (max-width: 768px) {
    padding: 0;
    h5 {
      font-size: 24px;
      line-height: 32px;
    }
    p {
      font-size: 18px;
      line-height: 28px;
      width: 100%;
    }
  }
`;
const ActivitiesContentWrapper = styled.div`
  padding: 0 5rem;
  // height: 822px;
  // overflow-y: scroll;
  // margin: 0;
  // overflow-x: hidden;
  // width: 95%;
  // &::-webkit-scrollbar {
  //   width: 12px;
  // }
  // &::-webkit-scrollbar-thumb {
  //   background-color: #888;
  //   border-radius: 0px;
  // }

  // &::-webkit-scrollbar-track {
  //   background-color: #f1f1f1;
  //   border-radius: 0px;
  // }
  h5 {
    font-family: "Lucida-Semibold";
    font-size: 28px;
    font-weight: 600;
    line-height: 44px;
    letter-spacing: 0em;
    color: #272727;
    margin: 0.5rem 0;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 400;
    line-height: 40px;
    letter-spacing: 0em;
    color: #656565;
    width: 85%;
    display: none;
  }
  img {
    border-radius: 5px;
    max-width: 580px;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 0 3rem 0 0;
    // width: 90%;
    // height: 700px;
    // display: flex;
    // flex-direction: column;
    // align-items: end;
    p {
      font-size: 20px;
      line-height: 36px;
      width: auto;
      display: none;
    }
    img {
      max-width: 500px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    display: flex;
    flex-direction: column;
    align-items: end;
    p {
      font-size: 20px;
      line-height: 36px;
    }
  }
  @media (max-width: 1024px) {
    display: block;
    padding: 0 0;
    h5 {
      font-size: 16px;
      line-height: 28px;
    }
    p {
      font-size: 14px;
      line-height: 24px;
    }
    img {
      max-width: 100%;
    }
  }
`;
const ActivitiesResponsiveWrapper = styled.div`
  display: none;
  @media (max-width: 1024px) {
    display: none;
  }
`;
const ActivitiesAccordion = styled.div`
  padding: 0 3rem;
  .accordion {
    border: none;
  }
  .accordion__item {
    border-bottom: 0.5px solid #c1c1c1 !important;
  }
  .accordion__button {
    padding: 16px 0px 8px !important;
    font-family: "Lucida-Semibold";
    font-size: 16px;
    font-weight: 600;
    line-height: 19px;
    letter-spacing: 0em;
    text-align: left;
    flex-direction: row;
    &:before {
      transform: rotate(45deg);
      position: relative;
      left: 0;
      top: 0;
    }
  }
  .accordion__button:after {
    content: "";
    transform: rotate(0deg) !important;
    border-bottom: none !important;
    border-right: none !important;
    background-image: url(${DownArrow});
    background-size: contain;
    background-repeat: no-repeat;
    width: 12px;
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
  .accordion__button[aria-expanded="true"]::before,
  .accordion__button[aria-selected="true"]::before {
    top: 8px;
    transform: rotate(-135deg);
  }
  @media (max-width: 768px) {
    padding: 0;
  }
`;
const ActivitiesAccordionItemPanel = styled(StyledAccordionItemPanel)`
  @media (max-width: 1024px) {
    p {
      font-family: "Lato-Regular";
      font-size: 14px;
      font-weight: 400;
      line-height: 24px;
      letter-spacing: 0em;
      color: #656565;
    }
  }
  @media (max-width: 768px) {
    p {
      font-size: 14px;
      line-height: 24px;
      width: 100%;
      margin: 0 0.75rem;
      align-items: center;
    }
  }
`;
const AccordionInnerContent = styled.div`
  display: flex;
  padding: 0 0 0.8rem 0.75rem;
  align-items: center;
  justify-content: center;
`;
const CarouselCardWrapper = styled.div`
  display: flex !important;
  flex-direction: column;
  align-items: center;
`;
export {
  ActivitiesMainContainer,
  ActivitiesHeaderWrapper,
  ActivitiesContentWrapper,
  ActivitiesResponsiveWrapper,
  ActivitiesAccordion,
  ActivitiesAccordionItemPanel,
  AccordionInnerContent,
  CarouselCardWrapper,
};
