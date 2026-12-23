import styled from "styled-components";
import variables from "../../styles/variables";

const { colors } = variables;

const FooterMargin = styled.section`
  // margin-top: 5rem;
  background-color: #13443e;
  @media (max-width: 768px) {
    // margin: 2.5rem 0 0;
  }
`;

const FooterContainer = styled.section`
  display: flex;
  flex-direction: column;
  padding: 90px 80px 42px;
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 1199px) {
    padding: 68px 80px 64px;
  }
  @media (max-width: 1024px) {
    padding: 2rem 1rem;
  }
`;
const FooterLogoContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const SukoonFooterLogoContainer = styled.div`
  padding: 0;
  @media (max-width: 1024px) {
    margin: 0 auto;
    > div {
      max-width: 260px;
      width: auto;
      height: auto;
    }
  }
`;

const QuicklinkContainer = styled.div`
  width: 100%;
  padding: 0rem 0 0 3rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 1.75rem 0 0 1rem;
  }
  @media (max-width: 1024px) {
    padding: 0;
  }
`;
const FooterMainContainer = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  padding: 1rem 0;
  border-bottom: 1px solid #fff;
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;
const SukoonFooterLogo = styled.div`
  border-radius: 7px;
  // width: 70%;
  cursor: pointer;
  img {
    width: 223px;
    height: 83px;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    img {
      width: 198px;
      height: 74px;
    }
  }
`;
const FooterIcon = styled.div`
  padding: 1.5rem 0 0.5rem 0;
  margin-left: 5px;

  @media (max-width: 1024px) {
    display: flex;
    justify-content: center;
    padding: 1rem 0 0.5rem 0;
  }
`;
const FooterIconPadding = styled.div`
  padding: 0 1.25rem 0 0;
  @media (max-width: 1300px) {
    padding: 0 1rem 0 0;
  }
`;
const IconFlex = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
`;

const FooterText = styled.div`
  margin: 1rem 0;
  > div {
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    color: #fff;
    padding-bottom: 1rem;
    gap: 0.5rem;
    display: flex;
    align-items: center;
    padding: 0.8rem 0 0rem;
    cursor: pointer;
  }
  p {
    margin: 0;
    &:hover {
      color: #d3d3d3;
      transition: color 0.3s ease-in;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 12px 0 0;
    > div {
      font-size: 14px;
      line-height: 20px;
      padding: 14px 0 0;
    }
  }
  @media (max-width: 1024px) {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    align-items: center;
    > div {
      font-size: 16px;
      padding: 0.5rem 0;
    }
    p {
      margin: 0.5rem 0;
    }
  }
  @media (max-width: 768px) {
    gap: 20px 0;
    > div {
      padding: 0;
    }
    p {
      margin: 0;
      font-size: 14px;
      line-height; 22px;
    }
  }
`;
const FooterImageWrapper = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
  margin: -4px 0 0;
  .gatsby-image-wrapper {
    width: 22px;
    height: 22px;
  }
  @media (max-width: 768px) {
    .gatsby-image-wrapper {
      width: 20px;
      height: 20px;
    }
  }
  .gatsby-image-wrapper-constrained {
    vertical-align: middle !important;
  }
  @media (max-width: 768px) {
    .gatsby-image-wrapper {
      margin: 0px 0 0;
    }
  }
`;
const FooterTextHeader = styled.div`
  > p {
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 700;
    font-size: 20px;
    line-height: 24px;
    color: #fff;
  }
`;

const FooterLinkText = styled.div`
  > p {
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    color: #fff;
  }
  > a {
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    text-decoration: none;
    line-height: 24px;
    padding-bottom: 10px;
    color: ${colors.light};
  }
`;
const FooterSpanDiv = styled.span`
  display: inline-flex;
  padding: 0 10px 0 5px;
`;
const FooterQuickLinks = styled.div`
  display: flex;
  flex-direction: column;
  width: 50%;
  @media (max-width: 768px) {
    width: 100%;
  }
`;
const QuickLinkMenu = styled.div`
  display: flex;
  justify-content: space-between;
  @media (max-width: 850px) {
    flex-direction: column-reverse;
  }
`;

const FacilitiesMenu = styled.div`
  display: flex;
  flex-direction: column;
`;
const FooterCopyRights = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-top-style: solid;
  border-top-color: #ffffff;
  width: 95%;
    padding-top: 1rem;
  @media (max-width: 1230px) {
    margin: 4rem 0 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 2rem 0 0;
  }
  @media (max-width: 1024px) {
    margin: 0;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
      padding-top: 1rem;
    }
`;

const CorporateDisclosures = styled.p`
  font-family: "Lato-Regular";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: #fff;
  margin: 0;
  @media (max-width: 1024px) {
    font-size: 16px;
  }
  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const CopyrightText = styled.p`
  font-family: "Lato-Regular";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: #fff;
  margin: 0;
  @media (max-width: 1024px) {
    font-size: 16px;
  }
  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const GrievanceOfficer = styled.p`
  font-family: "Lato-Regular";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: #fff;
  margin: 1rem 0 0 0;
  @media (max-width: 1024px) {
    font-size: 16px;
  }
  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

// ResponsiveDesign

const QuickLinkSubMenu = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 42%;
  @media (max-width: 850px) {
    width: 97%;
  }
`;

const QuickLinkContact = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 42%;
  @media (max-width: 850px) {
    flex-direction: row;
    width: 100%;
    margin-top: -1rem;
  }
`;

const QuickLinkHeader = styled.div`
  color: #fff;
  font-family: "Lato-Regular";
  font-weight: 600;
  font-size: 20px;
  line-height: 24px;
  // padding: 1rem 0;
  @media (max-width: 1199px) and (min-width: 768px) {
    font-size: 18px;
    line-height: 24px;
  }
  @media (max-width: 768px) {
    font-size: 18px;
    line-height: 24px;
    padding: 1rem 0 0.75rem;
  }
`;

const QuickLinkDataContent = styled.div`
  display: flex;
  margin: 1rem 0 0;
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 0;
  }
  @media (max-width: 768px) {
    margin: 0;
  }
`;

const QuickSectionContent = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-height: 350px;
  // overflow-y: scroll;
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 0px 0 0;
    width: 97%;
  }
  @media (max-width: 768px) {
    flex-wrap: wrap;
    max-height: fit-content;
    width: 100%;
    row-gap: 20px;
  }
`;

const QuickSectionContentHeader = styled.div`
  color: #fff;
  font-family: ${(props) =>
    props.fontWeight === 400 ? "Lato-Regular" : "Lato-Regular"};
  font-weight: ${(props) => (props.fontWeight ? props.fontWeight : "400")};
  font-size: 18px;
  line-height: 28px;
  padding: 0.4rem 0 0;
  // cursor: ${(props) => (props.fontWeight === 600 ? "auto" : "pointer")};
  border-bottom: 1px solid #fff;
  margin-bottom: 16px;
  padding-bottom: 16px;
  // border-bottom: 1px solid #fff;
  a {
    color: #fff;
    font: inherit;
    line-height: inherit;
    cursor: ${(props) => (props.fontWeight === 600 ? "auto" : "pointer")};
    &:hover {
      color: ${(props) => (props.fontSize ? "#d3d3d3" : "#fff")};
      transition: color 0.3s ease-in;
    }
  }
  @media (max-width: 1360px) {
    a {
      font: inherit;
      line-height: inherit;
    }
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    font-size: 16px;
    line-height: 24px;
    padding-top: 0.85rem;
    padding-bottom: 8px;
    a {
      font: inherit;
      line-height: inherit;
    }
  }
  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 22px;
    padding-bottom: 5px;
    a {
      font: inherit;
      line-height: inherit;
      padding: ${(props) =>
        props.propsDisplay ? "1rem 9rem 0.75rem 0px" : "1rem 1.5rem 0.2rem 0"};
    }
  }
  @media (max-width: 350px) {
    a {
      font: inherit;
      line-height: inherit;
      padding: ${(props) =>
        props.propsDisplay ? "1rem 5rem 0.75rem 0px" : "1rem 1.5rem 0.75rem 0"};
    }
  }
`;

const QuickSectionWrapper = styled.div`
  // overflow-y: scroll;
  margin: 0 0 10px;
  width: ${(props) => (props.propsDisplay ? "50%" : "auto")};
  @media (max-width: 768px) {
    margin: 0;
    width: ${(props) => (props.propsDisplay ? "100%" : "auto")};
  }
`;

const QuickWrapperDataContent = styled.div`
  overflow: hidden;
  display: ${(props) => (props.propsDisplay === true ? "grid" : "block")};
  grid-template-columns: repeat(2, auto);
  grid-template-rows: auto;
  grid-gap: 0px 18px;
  display: ${(props) => (props.propsDisplay === true ? "grid" : "block")};
  grid-template-columns: repeat(2, auto);
  grid-template-rows: auto;
  grid-gap: 0px 18px;
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 6px 0 0;
    grid-gap: 0px 58px;
  }
  @media (max-width: 768px) {
    margin: 6px 0 0;
    grid-gap: 0px 74px;
  }
`;
const QuicksectioncontentData = styled.div`
  font-family: ${(props) =>
    props.fontWeight ? "Lato-Regular" : "Lato-Regular"};
  font-weight: ${(props) => (props.fontWeight ? "600" : "400")};
  font-size: 16px;
  line-height: 24px;
  padding: 0px 0 6px;
  a {
    // p {
    color: #fff;
    margin: 0;
    &:hover {
      color: #d3d3d3;
      transition: color 0.3s ease-in;
      // }
    }
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    font-size: 14px;
    line-height: 20px;
    padding: 0 0 10px;
  }
  @media (max-width: 768px) {
    font-size: 14px;
    line-height: 22px;
    margin: 0;
    padding: 0 0 13px;
  }
`;
const FooterResponsive = styled.div`
  @media (max-width: 850px) {
    display: flex;
    align-self: start;
  }
`;

const FooterWrapper = styled.div`
  width: 100%;
  display: flex;
  margin-bottom: 3.25rem;
  @media (max-width: 1024px) {
    // margin-bottom: 3rem;
  }
  @media (max-width: 1024px) {
    flex-direction: column;
    // overflow-y: scroll;
    padding: 1rem 0;
    margin-bottom: 0;
  }
  @media screen and (max-width: 768px) {
    padding-top: 0rem;
  }
`;
const FooterLogoWrapper = styled.div`
  width: 35%;
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 30%;
  }
  @media (max-width: 1024px) {
    width: 100%;
  }
`;

const FooterStyle = {
  FooterLogoContainer,
  FooterMainContainer,
  FooterContainer,
  FooterMargin,
  SukoonFooterLogo,
  FooterIcon,
  FooterIconPadding,
  IconFlex,
  FooterText,
  FooterSpanDiv,
  FooterTextHeader,
  FooterLinkText,
  FooterQuickLinks,
  QuickLinkMenu,
  FacilitiesMenu,
  FooterCopyRights,
  CorporateDisclosures,
  CopyrightText,
  GrievanceOfficer,
  FooterResponsive,
  QuickLinkSubMenu,
  QuickLinkContact,
  FooterImageWrapper,
  SukoonFooterLogoContainer,
  QuickLinkDataContent,
  QuicklinkContainer,
  QuickLinkHeader,
  QuickSectionContent,
  QuickSectionContentHeader,
  FooterLogoWrapper,
  QuickSectionWrapper,
  QuickWrapperDataContent,
  QuicksectioncontentData,
  FooterWrapper,
};
export default FooterStyle;
