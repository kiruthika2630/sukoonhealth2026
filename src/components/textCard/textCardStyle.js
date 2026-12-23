import styled from "styled-components";

import { DefaultParagraphText } from "../../styles/commonStyle";

const TextCardWrapper = styled.div`
  width: 97%;
  margin: 0;
  display: ${(props) => (props.facilityhead ? "flex" : "block")};
  flex-direction: column;
  align-items: ${(props) => (props.facilityhead ? "start" : "center")};
  > h2 {
    font-family: "Lucida-Bold";
    font-size: 36px;
    font-weight: 700;
    line-height: 44px;
    letter-spacing: 0em;
    color: #272727;
    margin: 0;
  }
  @media (max-width: 1199px) and (min-width: 768px) {
    > h2 {
      font-size: 32px;
      line-height: 42px;
    }
  }
  @media (max-width: 768px) {
    width: 100%;
    z-index: 1;
    > h2 {
      font-size: ${(props) =>
        props.newDesign ? "24px !important" : "30px !important"};
      line-height: ${(props) =>
        props.newDesign ? "32px !important" : "32px !important"};
    }
  }
  @media (max-width: 460px) {
    max-width: 340px;
  }
  @media (max-width: 768px) {
    > h2 {
      font-size: 24px;
      line-height: 32px;
    }
  }
  @media (max-width: 375px) {
    > h2 {
      font-size: 24px !important;
      line-height: 32px !important;
    }
  }
`;
const ParagraphText = styled(DefaultParagraphText)`
  font-size: 22px;
  font-weight: 400;
  line-height: 38px;
  letter-spacing: 0em;
  text-align: left;
  color: #656565;
  margin-bottom: 40px;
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
    line-height: 32px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 22px;
    line-height: 32px;
  }
  @media (max-width: 768px) and (min-width: 375px) {
    font-size: 16px;
    line-height: 30px;
    margin: 0.75rem 0;
  }
  @media (max-width: 375px) {
    font-size: 16px;
    line-height: 30px;
  }
`;

export { TextCardWrapper, ParagraphText };
