import styled from "styled-components";
import variables from "../../styles/variables";

import { FlexAlignJustifyBetweenContainer } from "../../styles/commonStyle";
const { colors } = variables;

const TabMainWrapper = styled(FlexAlignJustifyBetweenContainer)`
  padding: ${(props) =>
    props.noPadding
      ? "0"
      : props.facilityhead
      ? "0"
      : props.isService
      ? "0.25rem 6rem 0rem"
      : "0rem 1rem "};
  margin-left: ${(props) => (props.isService ? "5%" : "unset")};
  top: 0;
  width: ${(props) => (props.fullwidth ? "auto" : "100%")};
  background-color: #fff;
  z-index: 1;
  max-width: 1440px;
  margin: ${(props) => (props.isService ? "0.5rem auto 0rem" : "0.75rem auto 1rem")};
  @media (max-width: 1100px) {
    margin: 0.5rem auto;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    justify-content: ${(props) =>
      props.isService ? "center" : "space-between"}!important;
    padding: ${(props) =>
      props.facilityhead ? "0" : props.isService ? "0" : "0rem 1rem "};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    justify-content: ${(props) =>
      props.isService ? "center" : "space-between"}!important;
  }
  @media (max-width: 900px) {
    button {
      display: none;
    }
    width: ${(props) => (props.responseStyle ? "95%" : "90%")};
    margin: auto;

    ${(props) =>
      props.responseStyle &&
      `padding: 1rem 0.5rem;
    li{
      text-align: center;
    }
    
    `}
  }
  @media (max-width: 768px) {
    padding: ${(props) => (props.isService ? "0 0 1rem" : "0.75rem 0rem 0rem")};
    width: ${(props) =>
      props.isService || props.respWidth
        ? "100%"
        : props.responseStyle
        ? "95%"
        : "90%"};
    overflow-x: scroll;
    scrollbar-width: none !important;
  }
`;
const TabInnerSection = styled.ul`
  width: ${(props) =>
    props.facilityhead ? "100%" : props.isService ? "100%" : "100%"};
  margin: ${(props) =>
    props.facilityhead ? "0" : props.isService ? "0" : " 0 auto"};
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: ${(props) =>
    props.isService ? "space-evenly !important" : "space-around !important"};
  gap: ${(props) =>
    props.facilityhead
      ? "34px"
      : props.isService
      ? "0 !important"
      : "10px !important"};
  @media (max-width: 1199px) and (min-width: 992px) {
    width: ${(props) =>
      props.facilityhead ? "100%" : props.isService ? "80%" : "100%"};
  }
  @media (max-width: 992px) and (min-width: 768px) {
  }
  @media (max-width: 900px) {
    width: 100%;
  }
  @media (max-width: 768px) {
    min-width: ${(props) => (props.isService ? "550px" : "max-content")};
    overflow-x: ${(props) => (props.isService ? "hidden" : "scroll")};
    gap: ${(props) =>
      props.isService
        ? "0 !important"
        : props.aboutUsPage
        ? "12px !important"
        : "13px !important"};
  }
`;
const TabList = styled.li`
  display: block;
  font-family: "Lato-Bold";
  font-size: 20px;
  font-weight: 700;
  line-height: ${(props) => (props.isService ? "32px" : "24px")};
  letter-spacing: 0em;
  color: ${(props) => (props.active ? "#13443E" : "#484848")};
  background: ${(props) => (props.active ? "#E6FFF7" : "#fff")};
  padding: ${(props) =>
    props.aboutUsPage
      ? "1.25rem 1rem"
      : props.isService
      ? "1.25rem 1.05rem"
      : "1.25rem 0rem"};
  cursor: pointer;
  width: ${(props) =>
    props.aboutUsPage ? "auto" : props.isService ? "20%" : "22%"};
  flex: ${(props) => (props.aboutUsPage ? "1 1 0" : "unset")};
  white-space: ${(props) => (props.aboutUsPage ? "nowrap" : "normal")};
  margin-top: ${(props) => (props.isService ? "1%" : "unset")};
  border-radius: 15px;
  border: ${(props) =>
    props.active ? "1px solid transparent" : "1px solid #dddddd"};
  text-align: center;
  &:hover {
    color: ${colors.primary};
  }
  a {
    color: inherit;
    text-decoration: none;
    &:hover {
      color: ${colors.primary};
    }
  }

  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 18px;
    line-height: 22px;
    padding: ${(props) =>
      props.aboutUsPage
        ? "0.75rem 0.75rem !important"
        : "0.75rem 1.25rem !important"};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 18px;
    line-height: 20px;
    padding: ${(props) =>
      props.aboutUsPage
        ? "0.75rem 0.75rem !important"
        : "0.75rem 1.25rem !important"};
  }
  @media (max-width: 768px) {
    width: ${(props) => (props.isService ? "100%" : "unset")};

    a {
      font-size: 10px;
    }
  }
  @media (max-width: 768px) {
    width: 100%;
    padding: ${(props) =>
      props.isService ? "0.5rem 0rem !important" : "0 !important"};
    border-radius: ${(props) => (props.isService ? "0px" : "10px")};
    border: ${(props) =>
      props.isService
        ? "none"
        : props.active
        ? "1px solid transparent"
        : "1px solid #dddddd"};
    background: ${(props) =>
      props.isService ? "#e6fff7" : props.active ? "#e6fff7" : "#fff"};
    a {
      font-size: 14px;
      border-bottom: ${(props) =>
        props.active ? "2px solid #13443E" : "none"};
      color: ${(props) => (props.active ? "#13443E" : "#656565")};
      padding: 0 0.5rem 0.5rem;
    }
  }
`;
const TabHighlight = styled.div`
  display: ${(props) => (props.isService ? "none" : "block")};
  background: #37474f;
  position: absolute;
  height: 8px;
  width: 13%;
  top: 76%;
  border-radius: 2px;
`;
const TabActiveListWrapper = styled.div`
  display: flex;
  justify-content: center;
  font-family: "Lato-Bold";
  font-weight: 700;
  font-size: 20px;
  line-height: 24px;
  letter-spacing: 0em;
  color: ${(props) => (props.active ? "#13443E" : "#484848")};
  p {
    margin: 0;
    padding: ${(props) => (props.aboutUsPage ? "0" : "0 10px")};
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    font-size: 18px;
    line-height: 20px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 18px;
    line-height: 20px;
  }
  @media (max-width: 768px) {
    font-family: "Lato-Regular";
    font-weight: ${(props) =>
      props.aboutUsPage ? (props.active ? "600" : "400") : "600"};
    font-size: 16px;
    line-height: 20px;
    letter-spacing: 0em;
    color: ${(props) => (props.active ? "#272727" : "#656565")};
    padding: ${(props) =>
      props.title === "Chhatarpur"
        ? "0.625rem 0.75rem"
        : props.aboutUsPage
        ? "0.625rem 0.5rem"
        : "0.625rem 0"};
    min-width: ${(props) =>
      props.title === "Chhatarpur"
        ? "max-content"
        : props.title === "Delhi"
        ? "158px"
        : props.aboutUsPage
        ? "80px"
        : "140px"};
  }
`;
const TabWebWrapper = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;
const TabRespWrapper = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: block;
  }
`;
export {
  TabHighlight,
  TabMainWrapper,
  TabInnerSection,
  TabList,
  TabActiveListWrapper,
  TabWebWrapper,
  TabRespWrapper,
};
