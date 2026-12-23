import styled from "styled-components";
import { DefaultParagraphText } from "../../styles/commonStyle";

const BlogMainWrapper = styled.section`
  overflow: hidden;
`;
const MaximumWrapper = styled.div`
  max-width: 1440px;
  margin: 0 auto;
`;
const BlogContentWrapper = styled.div`
  margin-bottom: 1.5rem;
  @media screen and (max-width: 1199px) {
    margin-bottom: 0rem;
  }
`;

const BlogParagraphText = styled(DefaultParagraphText)`
  line-height: 195.5%;
`;

const BlogTextWrapper = styled.div`
  width: 635px;
  margin: 4rem;
  @media (max-width: 768px) {
    h1 {
      padding: 0 1rem;
    }
    width: 100%;
    margin: 0;
    padding: 0 1rem;
  }
`;

const SecondarySubWrapper = styled.div`
  margin: 0 auto;
  padding: 0 0 0 4rem;
  max-width: 1440px;
  box-sizing: border-box;
  @media (max-width: 768px) {
    h2 {
      text-align: left;
      padding-left: 1rem;
    }
    padding: 0;
  }
`;
const FilterWrapper = styled.div`
  padding: 0 1.5rem;
`;
const BlogImageWrapper = styled.div`
  @media (max-width: 1024px) {
    display: none;
  }
`;
const BlogContentHeightWrapper = styled.div`
  padding: 0.3rem 0 0;
  @media screen and (max-width: 1199px) {
    padding: 0;
  }
  @media (max-width: 768px) {
    min-height: 850px;
    margin-top: 20px;
  }
`;
export {
  BlogMainWrapper,
  BlogContentWrapper,
  BlogParagraphText,
  BlogTextWrapper,
  SecondarySubWrapper,
  FilterWrapper,
  BlogImageWrapper,
  MaximumWrapper,
  BlogContentHeightWrapper,
};
