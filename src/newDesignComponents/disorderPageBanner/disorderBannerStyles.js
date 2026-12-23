import styled, { css } from "styled-components";
import BannerBg from "../../../static/banner-bg.webp";
import BannerTabBg from "../../images/disorders/disorder-tab-banner.webp";
import ResponsiveHeader from "../../../static/responsiveHeader_opt.webp";
import variables from "../../styles/variables";

const BannerSectionWrapper = styled.section`
  position: relative;
  background-image: url(${(props) =>
    props.bannerImageDesktop ? props.bannerImageDesktop : BannerBg});
  background-repeat: no-repeat;
  background-size: cover;
  min-height: 660px;
  @media screen and (max-width: 1300px) and (min-width: 1200px) {
    background-position: -100px 0px;
  }
  @media screen and (max-width: 1199px) {
    min-height: 600px;
    background-image: url(${(props) =>
      props.bannerImageTab ? props.bannerImageTab : BannerTabBg});
    background-repeat: no-repeat;
    background-size: cover;
  }
  @media (max-width: 768px) {
    background-image: url(${(props) =>
      props.bannerImageTab ? props.bannerImageTab : BannerTabBg});
    background-repeat: no-repeat;
    background-size: cover;
    min-height: 380px;
    max-height: fit-content;
    > img {
      width: 100%;
      min-height: 100%;
      object-fit: cover;
    }
  }
  @media (max-width: 600px) {
    background: none;
    min-height: 416px;
  }
`;

const BannerContentData = styled.div`
  > h1 {
    font-family: "Lucida-Semibold";
    font-size: 50px;
    font-weight: 600;
    line-height: 60px;
    letter-spacing: 0em;
    max-width: 760px;
    color: #fff;
    margin: 1rem 0 0.75rem 0;
  }
  > p {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 400;
    line-height: 36px;
    letter-spacing: 0em;
    color: #fff;
    margin: 0 0 1.5rem;
    width: 100%;
    max-width: 680px;
    margin-right: auto;
  }
  > button,
  > a.callUsCta {
    padding: 10px 16px;
    margin-top: 20px;
    width: ${(props) => (props.disorderPage ? "228px" : "auto")};
    font-size: 20px;
    color: #484848;
    background: #fff;
    border-radius: 5px;
    border: 0;
    outline: 0;
    line-height: 24px;
    font-weight: 700;
    font-family: "Lato-Bold";
    cursor: pointer;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    box-sizing: border-box;
    &:hover {
      box-shadow: 0 0 11px rgba(255, 255, 255, 0.6);
      background: #fff;
      color: #484848;
      outline: 0;
      border: 0;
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
      max-width: 630px;
    }
    button,
    a.callUsCta {
      font-size: 20px;
      line-height: 24px;
      padding: 10px 16px;
      margin: 0;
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
      max-width: 630px;
    }
    button,
    a.callUsCta {
      font-size: 20px;
      line-height: 24px;
      padding: 10px 16px;
    }
  }
  @media (max-width: 768px) {
    > h1 {
      font-size: 28px;
      line-height: 36px;
      max-width: 983px;
      margin: 1rem 0 0.5rem 0;
    }
    > p {
      font-size: 18px;
      line-height: 28px;
    }
    > button,
    > a.callUsCta {
      width: ${(props) => (props.disorderPage ? "84px" : "auto")};
      font-size: 16px;
      line-height: 20px;
      padding: 0.75rem 1rem;
      max-width: 100%;
      margin: 0;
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
      width: 85%;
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
  @media (max-width: 600px) {
    position: absolute;
    padding: 2rem 1rem 0;
    > h1 {
      margin-top: 0;
    }
    .mbl-home-page-logo {
      display: none !important;
    }
  }
`;
const BannerSectionInnerSection = styled.div`
  padding: 7.25rem 5rem 1.25rem;
  width: auto;
  bottom: 2px;
  top: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 1440px;
  margin: auto;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 7.5rem 3.125rem 1.25rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 7.5rem 3.125rem 1.25rem;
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
    justify-content: flex-start;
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
    margin-top: 70px;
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
      height: 600px;
      border-radius: 0;
      object-fit: cover;
    }
  }
  @media (max-width: 600px) {
    display: block;
    img {
      width: -webkit-fill-available;
      height: 100%;
    }
    .mbl-home-page-logo {
      height: 416px;
    }
  }
  @media (max-width: 376px) {
    img {
      height: 100%;
      max-width: 375px;
    }
  }
`;
const BannerDoctorFlexWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: end;
  @media screen and (max-width: 600px) {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
  }
`;
const DoctorFlexWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  background: #13443e;
  border-radius: 5px 0 0 5px;
  padding: 10px 20px 10px 10px;
  @media screen and (max-width: 600px) {
    border-radius: 0;
    width: 100%;
    justify-content: center;
  }
`;
const DoctorImage = styled.div`
  width: 70px;
  height: 70px;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
    object-position: center;
  }
  @media screen and (max-width: 600px) {
    width: 40px;
    height: 40px;
  }
`;
const DoctorContent = styled.div`
  @media screen and (max-width: 600px) {
    flex: 0 0 80%;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 20px;
    line-height: 24px;
    letter-spacing: 0px;
    color: #ffffff;
    margin: 0;
    font-weight: 600;
    &:not(:last-child) {
      margin-bottom: 10px;
    }
    @media screen and (max-width: 1199px) {
      font-size: 18px;
      line-height: 24px;
    }
    @media screen and (max-width: 600px) {
      font-size: 14px;
      line-height: 22px;
      &:not(:last-child) {
        margin-bottom: 5px;
      }
    }
    a {
      text-decoration: underline;
      text-underline-offset: 2px;
      font: inherit;
      color: inherit;
    }
  }
`;
const BannerSupportFlexWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: linear-gradient(
    95.24deg,
    rgba(255, 255, 255, 0.83) 4.31%,
    rgba(255, 255, 255, 0.71) 97%
  );
  border-radius: 5px;
  width: 100%;
  max-width: 850px;
  margin-right: auto;
  padding: 9px 0;
  @media screen and (max-width: 1199px) {
    max-width: 652px;
  }
  @media screen and (max-width: 768px) {
    display: none;
  }
  p {
    font-family: "Lato-Regular";
    font-weight: 600;
    font-size: 20px;
    line-height: 24px;
    letter-spacing: 0px;
    color: #13443e;
    margin: 0;
    @media screen and (max-width: 1199px) {
      font-size: 18px;
      line-height: 24px;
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
  BannerDoctorFlexWrapper,
  DoctorFlexWrapper,
  DoctorImage,
  DoctorContent,
  BannerSupportFlexWrapper,
};
