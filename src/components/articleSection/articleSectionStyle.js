import styled from "styled-components";
import { FlexContainer } from "../../styles/commonStyle";
import { ViewAllFaq } from "../faq/faqStyle";
const ArticleSectionWrapper = styled.section`
  min-height: ${(props) => (props.minHeight ? props.minHeight : "615px")};
  background-position: right;
  margin: ${(props) => (props.homeNewpage ? "0" : "4rem 0")};

  @media (max-width: 1024px) {
    background: transparent;
    min-height: auto;
  }
  @media (max-width: 768px) {
    margin: ${(props) => (props.homeNewpage ? "0" : "3rem 0")};
    padding: 0;
//     h2 {
//       text-align: left;
// }
`;
const ArticleSubWrapper = styled.div`
  background: ${(props) => (props.homeNewpage ? "none" : "#edf0ee")};
  border-radius: 350px 0 0 0;
  background-position: right;
  // padding-bottom: 2rem;
  @media (max-width: 1024px) {
    background: transparent;
  }
`;

const ArticleCardContainer = styled.div`
  margin-left: 0;
  @media (max-width: 768px) {
    margin: 0;
  }
`;
const ArticleInnerSectionWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 2rem;
  margin: 2.5rem auto 1.5rem;
  padding: 0 5rem;
  max-width: 1440px;
  @media (max-width: 1199px) {
    margin: 2.25rem auto 1rem;
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(1, 1fr);
    padding: 0 1rem;
    margin: 1rem 0 0;
  }
`;
const ArticleSectionFooter = styled(FlexContainer)`
  justify-content: ${(props) => (props.homeNewpage ? "center" : "end")};
  padding: 0 2rem 2rem 0;
  @media (max-width: 1199px) {
    padding: 1rem 0 0;
  }
  @media (max-width: 768px) {
    display: ${(props) => (props.urlPath ? "block" : "none")};
    padding: 0 2rem 0rem 0;
  }
`;
const SecondaryTitle = styled.h2`
  margin: 0;
  padding: 0 5rem;
  font-family: ${(props) =>
    props.fontFamily ? props.fontFamily : "Lucida-Bold"};
  font-weight: ${(props) => (props.fontWeight ? props.fontWeight : "700")};
  font-size: ${(props) => (props.fontSize ? props.fontSize : "36px")};
  color: ${(props) => (props.headerColor ? props.headerColor : "#272727")};
  line-height: ${(props) => (props.lineHeight ? props.lineHeight : "44px")};
  margin: ${(props) => (props.propsMargin ? props.propsMargin : "0 0 0.75rem")};
  max-width: 1440px;

  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: ${(props) =>
      props.responsiveFont ? props.responsiveFont : "32px"};
    line-height: ${(props) => (props.lineHeight ? props.lineHeight : "42px")};
    padding: 1rem 3rem 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: ${(props) =>
      props.responsiveFont ? props.responsiveFont : "32px"};
    line-height: 42px;
    padding: 0 3rem;
  }
  @media (max-width: 768px) {
    font-size: ${(props) =>
      props.mobResponsiveFont ? props.mobResponsiveFont : "24px"}!important;
    line-height: ${(props) =>
      props.mobResponsiveFont ? "28px" : "32px"} !important;
    margin: 0 0 0.35rem;
    padding: 0 1rem;
  }
`;

const SubTitleText = styled.h2`
  margin: ${(props) => (props.propsMargin ? props.propsMargin : "0")};
  margin-top: -10px;
  font-family: "Lato-Regular";
  font-size: 24px;
  padding: 0 5rem;
  color: ${(props) =>
    props.subHeaderColor ? props.subHeaderColor : " #656565"};
  font-weight: 400;
  line-height: ${(props) =>
    props.subLineHeight ? props.subLineHeight : "36px"};
  letter-spacing: 0em;
  max-width: 1440px;
  > a {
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

  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 22px;
    line-height: ${(props) =>
      props.responsiveSubline ? props.responsiveSubline : "32px"};
    margin: ${(props) => (props.responsiveSubline ? "-5px 0 0" : "-10px 0 0 ")};
    padding: 0 3rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 22px;
    line-height: ${(props) =>
      props.responsiveSubline ? props.responsiveSubline : "32px"};
    margin: ${(props) => (props.responsiveSubline ? "-5px 0 0" : "-10px 0 0 ")};
    padding: 0 3rem;
  }
  @media (max-width: 768px) {
    font-size: 18px !important;
    line-height: 28px !important;
    padding: 0 1rem;
  }
`;
const ViewAllButton = styled(ViewAllFaq)`
  margin: 0 0 0;
  color: #272727;
  // padding-bottom: 2rem;
  @media (max-width: 1199px) {
    padding: 0.5rem 0;
  }
  @media (max-width: 768px) {
    padding: 1.25rem 0 0.5rem;
  }
`;
export {
  ArticleSectionWrapper,
  ArticleInnerSectionWrapper,
  ArticleSectionFooter,
  ArticleCardContainer,
  SecondaryTitle,
  ArticleSubWrapper,
  SubTitleText,
  ViewAllButton,
};
