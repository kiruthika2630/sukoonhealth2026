import styled from "styled-components";
import {
  DefaultParagraphText,
  FlexAlignJustifyBetweenContainer,
} from "../../styles/commonStyle";

import variables from "../../styles/variables";

const { colors } = variables;

const ArticleCardWrapper = styled.div`
  background: ${colors.light};
  box-shadow: 0px 0px 7px 1px rgba(0, 0, 0, 0.08);
  border-radius: 10px;
  padding: 1rem;
`;
const ArticleCardHeader = styled.h5`
  font-family: "Lato-Bold";
  font-style: normal;
  font-weight: 700;
  font-size: 20px;
  line-height: 30.8px;
  color: #313131;
  margin: 0.875rem 0 0.25rem;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;
const ArticleCardDescription = styled(DefaultParagraphText)`
  font-size: 18px;
  line-height: 28px;
  color: #6e6e6e;
  overflow: hidden;
  margin: 0 0 0.75rem;
`;
const ArticleLabel = styled.label`
  font-family: "Lato-Regular";
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  line-height: 19.2px;
  display: block;
  color: #6e6e6e;
  text-transform: capitalize;
`;
const ArticleCardFooterSection = styled(FlexAlignJustifyBetweenContainer)`
  > a {
    button {
      font-family: "Lato-Bold";
      font-style: normal;
      font-weight: 700;
      font-size: 16px;
      line-height: 18px;
      color: #13443e;
      outline: 0;
      cursor: pointer;
      border: 0;
      background: transparent;
      display: flex;
      img {
        padding: 0 0 0 4px;
      }
    }
  }
`;
const ArticleIconSection = styled(FlexAlignJustifyBetweenContainer)`
  margin-top: 1rem;
  > div {
    display: flex;
    > button {
      > svg {
        border-radius: 50%;
        height: 40px;
        width: 40px;
        display: flex;
        > rect {
          fill: white;
        }
        > path {
          fill: rgba(19, 68, 62, 1);
        }
      }
    }
    > button:nth-child(2) {
      > svg {
        border: 2px solid rgba(19, 68, 62, 1);
        border-radius: 50%;
        height: 25px;
        width: 25px;
        display: flex;
        > rect {
          fill: white;
        }
        > path {
          fill: rgba(19, 68, 62, 1);
        }
      }
    }
  }
`;
const ArticleImageWrapper = styled.div`
  a {
    > img {
      border-radius: 5px;
      width: 100%;
    }
  }
  > img {
    border-radius: 5px;
    width: 100%;
  }
  @media (max-width: 700px) {
    max-height: fit-content;
  }
`;
const ArticleSubWrapper = styled.div`
  height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;
export {
  ArticleCardWrapper,
  ArticleCardDescription,
  ArticleCardHeader,
  ArticleLabel,
  ArticleIconSection,
  ArticleImageWrapper,
  ArticleCardFooterSection,
  ArticleSubWrapper,
};
