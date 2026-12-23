import styled from "styled-components";
import { FlexAlignCenterContainer } from "../../styles/commonStyle";
import variables from "../../styles/variables";

const { colors } = variables;

const MediaPageSection = styled.div`
  margin: ${(props) =>
    props.aboutUsPage ? "2.5rem 5rem 0" : "0rem 4rem 3.75rem"};
  padding: 0 0 3rem;
  #main-blog-section {
    margin: 0 0 2.5rem 0;
    @media screen and (max-width: 1199px) {
      margin: 0 0 36px 0;
    }
    @media screen and (max-width: 768px) {
      margin: 0 0 30px 0;
    }
  }
  #pagination-section {
    margin: 3rem 0 0;
    @media screen and (max-width: 1199px) {
      margin: 2.5rem 0 0;
    }
    @media screen and (max-width: 768px) {
      margin: 1.875rem 0 0;
    }
  }
  @media screen and (max-width: 1199px) {
    margin: 2.25rem 4rem 0rem;
    padding: 0 0 2.5rem;
  }
  @media (max-width: 768px) {
    margin: 1rem 1rem 0rem;
    padding: 0 0 1.875rem;
  }
`;
const TabsWrapper = styled(FlexAlignCenterContainer)`
  border-bottom: 1px solid #d6d6d6;
`;
const Tab = styled.h3`
  font-family: "Accanthis-Regular";
  font-style: normal;
  font-weight: 400;
  font-size: 30px;
  line-height: 28px;
  letter-spacing: 0.5px;
  border-bottom: ${(props) => (props.active ? "5px solid #37474F;" : "0px")};
  color: ${(props) => (props.active ? "#263238" : "#8F8F8F")};
  margin: 0;
  flex: 0.2;
  margin-right: 6rem;
  padding-bottom: 1.5rem;
  cursor: pointer;
  &:hover {
    color: ${colors.primary};
  }

  @media (max-width: 768px) {
    font-family: Accanthis-Regular;
    font-size: 12px;
    font-weight: 400;
    line-height: 28px;
    letter-spacing: 0.5px;
    text-align: center;
    color: rgba(143, 143, 143, 1);
    margin-right: 1rem;
    padding: 0 2rem;
    flex: 0.5;
  }
`;
const MediaPageHeader = styled.h1`
  font-family: "Accanthis-Bold";
  font-style: normal;
  font-weight: 700;
  font-size: 35px;
  line-height: 106.3%;
  letter-spacing: -0.01em;
  color: #263238;
  > span {
    font-size: 34px;
    font-weight: 400;
    font-family: "Accanthis-Regular";
    @media (max-width: 768px) {
      font-size: 18px;
    }
  }
`;
const GridSection = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 1.5rem;
`;
const FilterSection = styled.div`
  margin-bottom: 1.875rem;
  display: flex;
  border-radius: 14px;
  padding: 1.25rem;
  align-items: center;
  justify-content: space-between;
  background: rgba(240, 247, 244, 1);
  @media (max-width: 1100px) {
    flex-direction: column;
    margin-bottom: 40px;
  }
  @media (max-width: 375px) {
    margin: 0 0 1.25rem;
  }
`;
const ArticleGridSection = styled(GridSection)`
  margin: 1.875rem 0 0;
  grid-gap: 2.5rem;
  @media screen and (max-width: 1199px) {
    margin: 1.875rem 0;
    gap: 1.65rem;
  }
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(1, 1fr);
    margin: 1.25rem 0 1.25rem;
    gap: 1.5rem;
  }
`;
const FilterLabel = styled.label`
  display: block;
  margin-right: 1rem;
  font-family: "Lato-Bold";
  font-size: 28px;
  font-weight: 700;
  line-height: 34px;
  letter-spacing: 0em;
  color: #272727;
  @media (max-width: 1199px) and (min-width: 768px) {
    font-size: 24px;
    line-height: 32px;
  }
  @media (max-width: 1100px) {
    display: ${(props) => (props.faqLabel ? "block" : "none")};
  }
  @media (max-width: 768px) {
    display: block;
    margin-right: 0;
    margin-bottom: 0.8rem;
    font-size: 18px;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: 0em;
    text-align: left;
    color: rgba(101, 101, 101, 1);
  }
`;
const MediaHeaderWrapper = styled.div`
  margin: 3.2rem 0 0 4rem;
  h1 {
    margin-bottom: 5px;
  }
  @media screen and (max-width: 1199px) {
    margin-top: 2.1rem;
  }
  @media (max-width: 768px) {
    margin: 0rem 1rem 0px;
    padding: 1rem 0 0;
  }
`;
const MediaMainWrapper = styled.section`
  max-width: 1440px;
  margin: 0 auto;
`;
const MediaMinHeight = styled.div`
  min-height: 835px;
  @media (max-width: 450px) {
    min-height: 2010px;
  }
`;
export {
  MediaPageSection,
  TabsWrapper,
  Tab,
  MediaPageHeader,
  GridSection,
  FilterLabel,
  FilterSection,
  ArticleGridSection,
  MediaMainWrapper,
  MediaHeaderWrapper,
  MediaMinHeight,
};
