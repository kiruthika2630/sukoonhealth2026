import styled from "styled-components";
const MediaWrapper = styled.div`
  display: flex;
  padding: 2rem 5rem 2rem 5rem;
  align-items: center;
  max-width: 1440px;
  margin: 0 auto;
  cursor: pointer;
  @media (max-width: 768px) {
    padding: 0.5rem 1rem;
    align-items: center;
    > div {
      > svg {
        height: 12px;
        width: 6.782608509063721px;
        color: rgba(0, 0, 0, 1);
      }
    }
  }
`;

export const ResumeContent = styled.div`
  text-align: center;
`;
const BackWrapper = styled.div`
  margin: -5px 0 0;
  > p {
    margin: 0 0 0 10px;
    padding: 0 5px;
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 400;
    font-size: 24px;
    line-height: 40px;
    color: rgba(101, 101, 101, 1);
  }
  @media (max-width: 768px) {
    > p {
      font-family: "Lato-Regular";
      font-size: 16px;
      margin: 4px 0 0;
      font-weight: 400;
      color: rgba(0, 0, 0, 1);
    }
  }
`;
const MainImageWrapper = styled.div`
  > img {
    max-width: 100%;
  }

  @media (max-width: 768px) {
    display: flex;
    justify-content: center;
    > img {
      height: 209px;
    }
  }
`;

const MentalHealth = styled.div`
  > p {
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 400;
    font-size: 18px;
    line-height: 43px;
    padding-bottom: 1rem;
  }

  @media (max-width: 768px) {
    padding: 0 1rem;
    > p {
      font-size: 14px;
      line-height: 28px;
      letter-spacing: 0.02em;
      text-align: left;
    }
  }
`;
const MentalHealthHeader = styled.div`
  display: flex;
  align-items: flex-start;
  padding: 0 5rem;
  justify-content: center;
  flex-direction: column;
  max-width: 1440px;
  margin: 0 auto;
  height: 100%;
  > h1 {
    font-family: "Lucida-Semibold";
    font-size: 50px;
    font-weight: 600;
    line-height: 60px;
    letter-spacing: 0em;
    text-align: left;
    margin: 0 0 0.75rem 0;
    color: rgba(255, 255, 255, 1);
  }
  > p {
    color: rgba(255, 255, 255, 1) !important;
    text-align: left;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    > h1 {
      font-size: 44px;
      line-height: 56px;
    }
  }
  @media (max-width: 1024px) {
    box-sizing: border-box;
  }
  @media (max-width: 768px) {
    padding: 3rem 1rem;
    > p {
      font-size: 14px !important;
      line-height: 22px;
      margin-bottom: 0;
    }
    > h1 {
      font-size: 24px;
      line-height: 32px;
    }
  }

  @media (max-width: 375px) {
    > h1 {
      font-size: 28px;
      line-height: 36px;
    }
  }
`;
const DepressionWrapper = styled.div`
  display: flex;
  padding: 2rem 0;
  @media (max-width: 1024px) {
    flex-direction: column;
  }
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;
const DepressionContent = styled.div`
  width: 70%;
  @media (max-width: 1024px) {
    width: 100%;
  }
  > h3 {
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 500;
    font-size: 36px;
    line-height: 86px;
    margin: 0;
  }
  > p {
    font-family: "Lato-Regular";
    font-style: normal;
    font-weight: 400;
    font-size: 18px;
    line-height: 43px;
    margin: 0;
  }
  @media (max-width: 768px) {
    > h3 {
      font-family: "Lato-Bold";
      font-size: 20px;
    }
    > p {
      font-family: Lato-Regular;
      font-size: 14px;
      color: rgba(0, 0, 0, 1);
      font-weight: 400;
      line-height: 28px;
      letter-spacing: 0.02em;
      text-align: left;
      padding: 0 0 1rem 0;
    }
  }
`;
const DepressionImage = styled.div`
  padding-right: 2rem;
  @media (max-width: 1024px) {
    padding-right: 0;
    display: flex;
    justify-content: center;
  }
`;
const AnxietyImage = styled.div`
  padding-left: 2rem;
  @media (max-width: 1024px) {
    padding-left: 0;
    display: flex;
    justify-content: center;
  }
  @media (max-width: 768px) {
  }
`;
const AnxietyWrapper = styled.div`
  display: flex;
  padding: 2rem 0;
  @media (max-width: 1024px) {
    flex-direction: column-reverse;
  }
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;
const SocialIcon = styled.div`
  position: sticky;
  top: 0;
  margin-left: 2rem;
  margin-top: 5rem;
  height: 100vh;
  .social-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    border: none;
    background: none;
    padding: 0;
  }
  .instagram-icon {
    width: 56px;
    height: 56px;
    margin-bottom: 1rem;
    border-radius: 50%;
    background: #13443e;
  }
  .instagram-icon img {
    width: 28px;
    height: 28px;
    filter: brightness(0) invert(1);
  }
  .facebook-icon {
    width: 56px;
    height: 56px;
    margin-bottom: 1rem;
    border-radius: 50%;
    background: #13443e;
  }
  .facebook-icon img {
    width: 28px;
    height: 28px;
    filter: brightness(0) invert(1);
  }
  img {
    width: 56px;
    height: 56px;
  }
  @media (max-width: 1024px) {
    display: none;
  }
`;
const SingleSectionPadding = styled.div`
  padding: 2rem 0;
`;

export const ContentWrapper = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 5rem;
  display: flex;
  @media (max-width: 1024px) {
    padding: 0rem 1rem;
    > p {
      font-size: 16px !important;
    }
  }
  > p {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 400;
    line-height: 43px;
    letter-spacing: 0.02em;
    text-align: left;
    color: rgba(38, 50, 56, 1);
  }
`;

const BlogBannerShadeSection = styled.div`
  background: linear-gradient(
    96.56deg,
    rgba(0, 0, 0, 0.6) 39.92%,
    rgba(0, 0, 0, 0) 101.83%
  );
  width: 100%;
  height: 100%;
`;
const PillarPageContainer = styled.div`
  display: flex;
  padding: 7rem 5rem 5rem 5rem;
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 1024px) {
    padding: 0;
    flex-direction: column;
  }
`;
const TableOfContents = styled.div`
  position: sticky;
  top: 10px;
  box-shadow: 0px 0px 8.600000381469727px 0px rgba(0, 0, 0, 0.2);
  border-radius: 6px;
  min-width: 360px;
  box-sizing: border-box;
  padding: 1rem;
  margin-right: 3.5rem;
  height: 498px;
  overflow-y: auto;
  > h5 {
    color: rgba(19, 68, 62, 1);
    margin: 0 0 2.25rem;
    font-family: "Lato-Bold";
    font-size: 24px;
    font-weight: 700;
    line-height: 32px;
    letter-spacing: 0em;
    text-align: justified;
  }
  @media (max-width: 1199px) {
    font-size: 20px;
    line-height: 28px;
    h5{
      margin: 0 0 2.25rem;
    }
  }
  @media (max-width: 1024px) {
    display: none;
  }
  @media (max-width: 375px) {
    font-size: 16px;
    line-height: 22px;
  }
`;
const TableOfContentsUnorderedList = styled.ul`
  margin: 0;
  padding: 0 0 0 1.5rem;
  @media (max-width: 1024px) {
    width: 90%;
    margin: auto;
  }
`;
const TableOfContentsList = styled.li`
  list-style: disc;
  margin: 1.25rem 0;
  &::marker {
    color: ${(props) =>
      props.active ? "rgba(19, 68, 62, 1)" : "rgba(144, 144, 144, 1)"};
  }
  > a {
    font-family: "Lato-Bold";
    font-size: 18px;
    font-weight: 400;
    line-height: 28px;
    letter-spacing: 0em;
    text-align: justified;
    color: ${(props) =>
      props.active ? "rgba(19, 68, 62, 1)" : "rgba(144, 144, 144, 1)"};
  }
  @media (max-width: 1199px) {
    > a {
      font-family: "Lato-Regular";
      font-size: 16px;
      font-weight: ${(props) => (props.active ? 700 : 400)};
      line-height: 24px;
      color: ${(props) => (props.active ? "#13443E" : "#272727CC")};
    }
  @media (max-width: 375px) {
    > a {
      font-size: 14px;
      font-weight: ${(props) => (props.active ? 700 : 400)};
      line-height: 22px;
      color: ${(props) => (props.active ? "#13443E" : "#272727CC")};
    }
  }
`;
const ContentMainWrapper = styled.div`
  margin: -28px 0 0;
  h2 {
    font-family: "Lucida-Semibold";
    font-size: 36px;
    font-weight: 600;
    line-height: 44px;
    letter-spacing: 0em;
    color: #272727;
  }
  p {
    color: #656565 !important;
  }
  .cheer-card-sub p,
  .cheer-card-sub ul li,
  .cheer-card-sub ol li,
  .cheer-card-sub div ul li,
  .cheer-card-sub div ol li {
    font-size: 22px !important;
    line-height: 38px !important;
  }
  a {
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
  p {
    .cheer-card-sub {
      span {
        img {
          display: flex;
          justify-content: center;
          margin: 0 auto;
        }
      }
    }
  }
  @media (max-width: 1199px) {
    line-height: 42px;
    .cheer-card-sub p,
    .cheer-card-sub ul li,
    .cheer-card-sub ol li,
    .cheer-card-sub div ul li,
    .cheer-card-sub div ol li {
      font-size: 18px !important;
      line-height: 32px !important;
    }
  }
  @media (max-width: 768px) {
    .cheer-card-sub p,
    .cheer-card-sub ul li,
    .cheer-card-sub ol li,
    .cheer-card-sub div ul li,
    .cheer-card-sub div ol li {
      font-size: 16px !important;
      line-height: 30px !important;
    }
  }
  @media (max-width: 1024px) {
    margin: 16px 0px 0px;
  }
  @media (max-width: 1024px) {
    width: 93%;
    margin: 16px auto 0;
    img {
      width: 100%;
      height: 100%;
    }
    h2 {
      line-height: 42px !important;
    }
  }
`;
const ResponsiveTableOfContents = styled.div`
  box-shadow: 0px 0px 8.600000381469727px 0px rgba(0, 0, 0, 0.2);
  border-radius: 6px;
  box-sizing: border-box;
  padding: 1rem;
  background: #fff;
  border: 1px solid #13443e;
  height: ${(props) => (props.showAll ? "365px" : "auto")};
  overflow-y: scroll;
`;
const ResponsiveTableWrapper = styled.div`
  display: none;
  @media (max-width: 1024px) {
    display: block;
    position: sticky;
    top: 0px;
    overflow-y: scroll;
    padding: 1rem;
    background: #fff;
    z-index: 9;
    border-bottom: 1px solid #c1c1c1;
    h5 {
      margin: 0;
      font-family: "Lato-Bold";
      font-size: 20px;
      font-weight: 700;
      line-height: 28px;
      text-align: left;
      color: #13443e;
      display: flex;
      justify-content: space-between;
      width: 90%;
      margin: 0 auto;
    }
  }
  @media (max-width: 375px) {
    h5 {
      font-size: 16px;
      line-height: 22px;
    }
  }
  @media (max-width: 350px) {
    padding: 0.75rem;
  }
`;
const HeaderTextSpanWrapper = styled.h5``;

const IndividualPillarDataWrapper = styled.div`
  background: ${(props) =>
    props.keytakeaways
      ? "linear-gradient(109.41deg, rgba(19, 68, 62, 0.06) -7.18%, rgba(19, 68, 62, 0.03) 96.09%);"
      : "none"};
  padding: ${(props) => (props.keytakeaways ? "1rem 2rem " : "0")};
  border-radius: ${(props) => (props.keytakeaways ? "10px " : "0")};
  margin: ${(props) => (props.keytakeaways ? "0 0 2rem" : "0")};
  h2 {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 36px !important;
    line-height: 44px !important;
  }

  @media (max-width: 768px) {
    h2 {
      font-size: 32px !important;
      line-height: 42px !important;
    }
  }

  @media (max-width: 600px) {
    padding: ${(props) => (props.keytakeaways ? "1rem" : "0")};
    margin: ${(props) => (props.keytakeaways ? "0 0 1rem" : "0")};
    h2 {
      img {
        width: 60px;
      }
    }
  }

  @media (max-width: 375px) {
    h2 {
      font-size: 24px !important;
      line-height: 32px !important;
    }
  }

  @media (max-width: 350px) {
    max-width: 300px;
  }

  @media screen and (max-width: 768px) {
    .cheer-card-sub-title div:has(table) {
      overflow-x: scroll;
    }
  }
  @media (max-width: 350px) {
    max-width: 300px;
  }
`;

export {
  SingleSectionPadding,
  MediaWrapper,
  BackWrapper,
  MainImageWrapper,
  MentalHealthHeader,
  DepressionWrapper,
  DepressionContent,
  DepressionImage,
  AnxietyImage,
  AnxietyWrapper,
  MentalHealth,
  SocialIcon,
  BlogBannerShadeSection,
  PillarPageContainer,
  TableOfContents,
  TableOfContentsUnorderedList,
  TableOfContentsList,
  ContentMainWrapper,
  ResponsiveTableOfContents,
  HeaderTextSpanWrapper,
  ResponsiveTableWrapper,
  IndividualPillarDataWrapper,
};
