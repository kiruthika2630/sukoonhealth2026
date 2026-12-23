import styled from "styled-components";
import FlowerBg from "../../newDesignImages/ourmission/flower_bg.jpg";
import ResponsiveFlowerBg from "../../images/disorders/reponsive_flower_bg.jpg";
const AddictionSymptomsStyle = styled.section`
  padding: 1.5rem 0rem 0.6rem 5rem;
  background: url(${FlowerBg}) top left no-repeat, #ffffff;
  background-size: auto;
  background-blend-mode: multiply;
  @media screen and (max-width: 1199px) {
    padding: 2rem 0rem 0rem 3.125rem;
  }
  @media (max-width: 768px) {
    padding: 1.875rem 0rem 10px 1rem;
    background: url(${ResponsiveFlowerBg}) top left no-repeat;
    background-position: 0px -10px;
  }
  .main-subtitle {
    margin: 0rem 2rem 0 0;
    &:first-child {
      margin-bottom: 0.5rem;
    }
    @media screen and (max-width: 1199px) {
      margin: 0.75rem 2rem 0.75rem 0 !important;
    }
    @media screen and (max-width: 768px) {
      margin: 0.75rem 0.875rem 0.75rem 0 !important;
    }
  }
`;
const AdddictionTitleWrapper = styled.div`
  margin: 2rem 0;
  @media screen and (max-width: 1199px) {
    margin: 0rem 0 1rem;
  }
`;
const TwoSymptomsCardsRow = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding-left: ${({ disorderPage }) => (disorderPage ? "46px" : "0")};
  padding-right: 5rem;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 25px;
  align-items: stretch;

  > * {
    min-height: 0;
    height: 100%;
  }

  @media screen and (max-width: 1199px) {
    padding-right: 3.125rem;
  }
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

const AddictionCardWrapper = styled.div`
  border: 1px solid #ececec;
  border-radius: 10px;
  padding: 1.5rem;
  background: #ffffff;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-height: ${({ stretchEqualRow, descriptionList }) =>
    stretchEqualRow
      ? "0"
      : descriptionList
      ? "287px"
      : "193px"};
  @media screen and (max-width: 1199px) {
    min-height: ${({ stretchEqualRow, descriptionList }) =>
      stretchEqualRow
        ? "0"
        : descriptionList
        ? "320px"
        : "221px"};
  }
  @media screen and (max-width: 768px) {
    min-height: ${({ stretchEqualRow, descriptionList }) =>
      stretchEqualRow
        ? "0"
        : descriptionList
        ? "300px"
        : "170px"};
    padding: 0.6rem;
  }
  h2 {
    font-family: "Lato-Bold";
    font-weight: 700;
    font-size: 24px;
    line-height: 32px;
    letter-spacing: 0px;
    color: #13443e;
    margin: 8px 0;
    @media screen and (max-width: 768px) {
      font-size: 16px !important;
      line-height: 22px !important;
    }
  }
  p {
    font-family: "Lato-Regular";
    font-weight: 400;
    font-size: 18px;
    line-height: 28px;
    letter-spacing: 0px;
    color: #656565;
    margin: 8px 0;
    strong {
      font-weight: 700;
    }
    @media screen and (max-width: 768px) {
      font-size: 14px;
      line-height: 22px;
    }
  }
  > img {
    width: 60px;
    height: 60px;
    object-fit: contain;
    flex-shrink: 0;
    align-self: flex-start;
  }
  li {
    display: flex;
    flex-wrap: nowrap;
    gap: 8px;
    align-items: baseline;
    font-family: "Lato-Regular";
    font-weight: 400;
    font-size: 18px;
    line-height: 24px;
    letter-spacing: 0px;
    color: #656565;
    /* Reduce vertical gap between list items */
    margin: 4px 0;
    img {
      position: relative;
      top: 2px;
    }
    @media screen and (max-width: 768px) {
      font-size: 14px;
      line-height: 22px;
    }
  }
  @media screen and (max-width: 768px) {
    > img {
      width: 34px;
      height: 34px;
    }
  }
`;

const BottomSubtitleBox = styled.div`
  display: flex;
  justify-content: center;
  margin: 1.5rem 0 2.5rem 0;
  > div {
    background-color: rgb(245, 245, 245);
    border-radius: 10px;
    padding: 1.5rem 3rem;
    display: inline-block;
    text-align: center;
    border: 1px solid rgb(236, 236, 236);

  }
  p {
    margin: 0;
    font-family: "Lato-Regular";
    font-size: 22px;
    line-height: 32px;
    font-weight: 400;
    color: rgb(19, 68, 62);
  }
  a {
    color: rgb(19, 68, 62);
    text-decoration: underline;
    font-weight: 600;
    &:hover,
    &:visited {
      color: rgb(19, 68, 62);
    }
  }
  @media (max-width: 1199px) {
    margin: 1rem 0 2rem 0;
    > div {
      padding: 1.25rem 2rem;
    }
    p {
      font-size: 20px;
      line-height: 28px;
    }
  }
  @media (max-width: 768px) {
    margin: 1rem 0 1.5rem 0;
    > div {
      padding: 1rem 1.5rem;
    }
    p {
      font-size: 16px;
      line-height: 24px;
    }
  }
`;

export {
  AddictionSymptomsStyle,
  AddictionCardWrapper,
  AdddictionTitleWrapper,
  BottomSubtitleBox,
  TwoSymptomsCardsRow,
};
