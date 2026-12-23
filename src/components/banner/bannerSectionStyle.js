import styled, { css } from "styled-components";
import BannerBg from "../../../static/banner-bg.webp";
import ResponsiveHeader from "../../../static/responsiveHeader_opt.webp";
import variables from "../../styles/variables";

const BannerSectionWrapper = styled.section`
  position: relative;
  background: url(${BannerBg});
  background-repeat: no-repeat;
  background-size: cover;
  min-height: 578px;
  @media screen and (min-width: 1200px) {
    min-height: 540px;
  }
  @media (max-width: 768px) {
    background: url(${ResponsiveHeader});
    background-repeat: no-repeat;
    background-size: cover;
    min-height: 416px;
    max-height: fit-content;
    > img {
      width: 100%;
      min-height: 500px;
      object-fit: cover;
    }
  }
  @media (max-width: 600px) {
    background: linear-gradient(rgba(0,0,0,.48), rgba(0,0,0,.48)), url(${ResponsiveHeader}) center / cover no-repeat;
  }
`;

const BannerContentData = styled.div`
  > h2 {
    font-family: "Lato-Bold";
    font-size: 26px;
    line-height: 34px;
    font-weight: 600;
    color: #fff;
    max-width: 665px;
    margin: 0 0 0.75rem;
  }
  > h1 {
    font-family: "Lucida-Semibold";
    font-size: 50px;
    font-weight: 600;
    line-height: 60px;
    letter-spacing: 0em;
    max-width: 665px;
    color: #fff;
    margin: 1rem 0 0.75rem 0;
  }

  > p {
    font-family: "Lato-Regular";
    font-size: 20px;
    font-weight: 400;
    line-height: 30px;
    max-width: 665px;
    letter-spacing: 0em;
    color: #fff;
    margin: 0 0 1.5rem;
  }
  > a,
  > button {
    padding: 10px 16px;
    font-size: 20px;
    color: #484848;
    border-radius: 5px;
    line-height: 24px;
    &:hover {
      box-shadow: 0 0 11px rgba(255, 255, 255, 0.6);
      background: #fff;
      color: #484848;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    > h1 {
      font-size: 44px;
      line-height: 56px;
      max-width: 983px;
    }
    > p {
      font-size: 22px;
      line-height: 32px;
    }
    > a,
    > button {
      font-size: 18px;
      line-height: 20px;
      padding: 12px 16px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    > h1 {
      font-size: 44px;
      line-height: 56px;
      max-width: 983px;
    }
    > p {
      font-size: 22px;
      line-height: 32px;
    }
    > a,
    > button {
      font-size: 18px;
      line-height: 20px;
      padding: 12px 16px;
    }
  }
  @media (max-width: 768px) {
    > h1 {
      font-size: 24px;
      line-height: 32px;
      max-width: 983px;

      margin: 1rem 0 0.5rem 0;
    }
    > p {
      font-size: 18px;
      line-height: 28px;
    }
    > a,
    > button {
      font-size: 16px;
      line-height: 20px;
      padding: 0.75rem 1rem;
      max-width: 100%;
    }
  }

  @media (max-width: 1024px) {
    transition: box-shadow 0.3s;
  }
  @media (max-width: 768px) {
    br {
      display: none;
    }
  }
  @media (max-width: 768px) {
    h1 {
      width: 75%;
    }
    > p {
      margin-bottom: 0.5rem;
      width: 74%;
    }
  }
  @media (max-width: 430px) {
    h1 {
      width: 90%;
    }
  }
  @media (max-width: 376px) {
    > p {
      width: 85%;
    }
  }
  @media (max-width: 361px) {
    h1 {
      font-size: 24px;
    }
  }
  @media (max-width: 768px) {
    > h2 { font-size: 20px; line-height: 27px; max-width: 100%; }
    > h1, > p { width: 100%; }
    > p { font-size: 16px; line-height: 24px; }
  }
  @media (max-width: 600px) {
    position: relative;
    z-index: 1;
    padding: 2rem 1rem;
  }
`;
const BannerSectionInnerSection = styled.div`
  padding: 4.25rem 5rem 4rem;
  width: auto;
  bottom: 2px;
  top: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 1440px;
  margin: auto;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 3rem 3.125rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 3rem 3.125rem;
  }
  @media (max-width: 768px) {
    padding: 1rem;
    > h1 {
      font-size: 34px;
      line-height: 40px;
      margin: 0rem 0 0.75rem 0;
    }
    > p {
      font-size: 18px;
      line-height: 28px;
    }
  }
  @media (max-width: 768px) {
    padding: 1rem;
  }
  @media (max-width: 600px) {
    padding: 0;
  }
`;
const BannerSectionNotesWrapper = styled.ul`
  padding: 0;
  margin: 1.5rem 0 0 0;
  display: flex;
  align-items: center;
  > li {
    margin: 0;
    text-align: center;
    padding: 0 2.5rem;
    position: relative;
    &:after {
      content: "";
      background: ${variables.colors.light};
      display: block;
      width: 2px;
      position: absolute;
      right: 0;
      height: 63px;
      top: 50%;
      transform: translateY(-50%);
    }
  }
  > li:first-child {
    padding-left: 0;
  }
  > li:last-child {
    padding-right: 0;
    &:after {
      display: none;
    }
  }
  @media screen and (max-width: 1199px) {
    margin-top: 24px;
  }
  @media (max-width: 768px) {
    margin: 0;
  }
  @media (max-width: 768px) {
    flex-wrap: wrap;
    margin: 0.5rem 0 0 0;
    > li:nth-child(3) {
      padding-left: 0;
    }
    > li:last-child {
      padding-left: 0px;
      &:after {
        display: none;
      }
    }
    > li {
      text-align: left;
      padding: 0 2.5rem 0 0;
      &:after {
        background: none;
      }
    }
  }
  @media (max-width: 434px) {
    > li:last-child {
      padding-left: 30px;
    }
  }
  @media (max-width: 360px) {
    > li:last-child {
      padding-left: 26px;
    }
  }
  @media (max-width: 768px) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 16px;
    > li, > li:first-child, > li:nth-child(3), > li:last-child {
      padding: 0;
      text-align: left;
    }
    > li:after { display: none; }
  }
`;
const BannerSectionNotesItem = styled.p`
  font-family: ${(props) =>
    props.fontFamily === "bold" ? "Lato-Bold" : "Lato-Regular"};
  font-size: ${(props) => (props.fontFamily === "bold" ? "36px" : "24px")};
  line-height: ${(props) => (props.fontFamily === "bold" ? "44px" : "32px")};
  letter-spacing: 0px;
  margin: 16px 0 20px;
  font-weight: 600;
  color: ${(props) =>
    props.fontFamily === "bold" ? variables.colors.light : "#E0E0E0"};

  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: ${(props) => (props.fontFamily === "bold" ? "32px" : "24px")};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: ${(props) => (props.fontFamily === "bold" ? "32px" : "24px")};
  }
  @media (max-width: 768px) {
    font-size: ${(props) => (props.fontFamily === "bold" ? "20px" : "16px")};
    line-height: 22px;
    padding-top: 0.3rem;
    ${(props) =>
      props.fontFamily !== "bold"
        ? css`
            margin: 0px;
          `
        : css`
            margin-bottom: 0px;
            margin-top: 6px;
          `};
  }
  @media (max-width: 360px) {
    font-size: ${(props) => (props.fontFamily === "bold" ? "18px" : "14px")};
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
    background: variables.colors.light,
    boxShadow: "0px 0px 24px 0px #00000012",
    border: "1px solid #E0E0E0",
    borderRadius: "10px",
    maxWidth: "1200px",
    position: "static",
    maxHeight: "92vh",
    padding: "2rem",
    boxSizing: "border-box",
  },
};
const BannerResponsiveBg = styled.div`
  display: none;
  @media (max-width: 768px) {
    .mbl-home-page-logo {
      display: block !important;
      height: 416px;
    }
  }
  @media (max-width: 600px) {
    display: none;
    position: relative;
    z-index: 0;
    img {
      width: -webkit-fill-available;
      height: 482px;
    }
  }
  @media (max-width: 376px) {
    img {
      height: 482px;
      max-width: 375px;
    }
  }
`;
export {
  BannerSectionWrapper,
  BannerContentData,
  BannerSectionInnerSection,
  BannerSectionNotesWrapper,
  BannerSectionNotesItem,
  modalStyle,
  BannerResponsiveBg,
};
