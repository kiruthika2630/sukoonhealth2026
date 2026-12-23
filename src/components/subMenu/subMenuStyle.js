import styled from "styled-components";

import { FlexAlignJustifyBetweenContainer } from "../../styles/commonStyle";

import variables from "../../styles/variables";

const { colors } = variables;

const SubMenuContainer = styled.section`
  background: ${colors.light};
  border-bottom: 1px solid #f5f5f5;
  border-top: 1px solid #f5f5f5;
  box-shadow: 0px 25px 26px rgba(0, 0, 0, 0.1);
  min-height: ${(props) => (props.top ? "fit-content" : 0)};
  position: absolute;
  width: 100%;
  // max-width: 1440px;
  top: ${(props) => (props.top ? props.top : "-100%")};
  left: 0;
  transition: top 0.5s;
  opacity: ${(props) => (props.top ? 1 : 0)};
  z-index: ${(props) => (props.top ? 3 : 0)};
  /* overflow + max-height here clips position:absolute nested location flyouts */
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  @media (min-width: 1025px) {
    max-height: none;
    overflow: visible;
  }
`;
const MenuInnerSection = styled(FlexAlignJustifyBetweenContainer)`
  padding: 0rem 1rem 2rem 2rem;
  align-items: start;
  max-width: 1440px;
  margin: 0 auto;
  cursor: auto;
  width: 87%;
`;
const SubMenuListWrapper = styled.nav`
  width: 50%;
  flex-grow: 1;
  margin-top: 1rem;
  > h6 {
    font-family: "Lucida-Regular";
    font-style: normal;
    font-weight: 400;
    font-size: 24px;
    line-height: 24px;
    margin: 0 0 1rem 0;
    color: #246335;
    a {
      color: inherit;
      text-decoration: none;
      color: ${colors.primary};
    }
  }
  > ul {
    margin: 0;
    > li {
      margin-bottom: 1rem;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      &:last-child {
        margin-bottom: 0;
      }
      &.has-nested .nested-trigger-wrapper {
        position: relative;
        display: inline-flex;
        align-items: center;
      }
      &.has-nested .nested-trigger-wrapper > div {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      &.has-nested .nested-trigger-wrapper > div::after {
        content: "›";
        font-size: 16px;
        line-height: 1;
        color: rgba(0, 0, 0, 0.5);
      }
      a {
        font-family: "Lucida-Regular";
        font-style: normal;
        font-weight: 400;
        font-size: 18px;
        text-decoration: none;
        line-height: 19px;
        color: #000000;
        &:hover {
          color: ${colors.primary};
          transition: color 0.3s ease-in;
        }
      }
      .nested-trigger-wrapper .nested-location-menu {
        position: absolute;
        top: -0.5rem;
        left: 100%;
        transform: translate(0, 0);
        margin-left: 4px;
        padding: 0.75rem 1rem;
        list-style: none;
        background: ${colors.light};
        box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        min-width: 400px;
        z-index: 20;
        border: 1px solid rgba(0, 0, 0, 0.06);
        > li {
          margin-bottom: 0.5rem;
          &:last-child {
            margin-bottom: 0;
          }
          > a {
            font-size: 16px;
            line-height: 18px;
            color: #000000;
            text-decoration: none;
            &:hover {
              color: ${colors.primary};
            }
          }
        }
      }
      /* Last row: open flyout upward so it stays on-screen when the list ends low */
      &:last-child.has-nested .nested-trigger-wrapper .nested-location-menu {
        top: auto;
        bottom: 0;
      }
    }
  }
  @media (max-width: 1300px) {
    > h6 {
      font-size: 20px;
    }
  }
  @media (max-width: 1150px) {
    > h6 {
      line-height: 28px;
    }
  }
`;
const SubMenuImageWrapper = styled.div`
  align-itself: center;
  margin: 0 auto;
  flex-grow: 3;
  text-align: center;
  margin-top: 1rem;
  min-width: ${(props) => (props.maxWidth === 400 ? "400px" : "auto")};
  min-height: ${(props) => (props.imgHeight ? props.imgHeight : "auto")};
  img {
    max-width: ${(props) => (props.maxWidth === 400 ? "400px" : "700px")};
    min-height: ${(props) => (props.imgHeight ? props.imgHeight : "auto")};
  }
`;

export {
  SubMenuContainer,
  MenuInnerSection,
  SubMenuListWrapper,
  SubMenuImageWrapper,
};
