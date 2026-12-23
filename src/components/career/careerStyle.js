import styled from "styled-components";

import { DefaultParagraphText } from "../../styles/commonStyle";
import variables from "../../styles/variables";
import { FilterLabel } from "../mediaPage/mediaPageStyle";
import { SecondaryHeaderH1 } from "../secondaryHeaderTitle/secondaryHeaderTitleStyle";
const { colors } = variables;

const CareerSectionWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 3rem;
  @media (max-width: 1024px) {
    flex-direction: column;
    height: auto;
    align-items: center;
    padding: 2rem 1rem;
  }
  @media (max-width: 768px) {
    padding: 4.5rem 1rem 2rem;
    margin: 0;
  }
`;
const CareerSectionTextWrapper = styled.div`
  width: 45%;
  margin: 2rem 2.5rem;
  @media (max-width: 768px) {
    width: 100%;
    margin: 0;
    padding: 0 1.25rem 0 1.25rem;
  }
`;
const CareerSectionParagraphText = styled(DefaultParagraphText)`
  line-height: 195.5%;
  text-align: justify;
  text-justify: distribute;
  text-align-last: left;
  word-spacing: -1px;
`;
const ContentSectionWrapper = styled.div``;
const GridSection = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 1.5rem;
  @media (max-width: 925px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;
const FilterSection = styled(GridSection)`
  margin: 2rem 2.5rem;

  @media (max-width: 768px) {
    display: ${(props) => (props.filterShow === true ? "grid" : "none")};
    width: 93%;
    margin: 2rem auto;
  }
`;
const FilterLabelWrapper = styled(FilterLabel)``;

const CareerCardSectionWrapper = styled.section`
  padding: 0 2rem 0 2rem;
  min-height: fit-content;
  max-height: 615px;
  position: relative;
  z-index: 1;
  @media (max-width: 1024px) {
    background: transparent;
    margin-bottom: 0;
    margin-left: 0;
    padding: 0 1.25rem 2rem 1.25rem;
    max-height: fit-content;
  }
`;
const CareerCardInnerWrapper = styled(GridSection)`
  grid-gap: 2rem;
  margin: 4rem 3rem;
  @media (max-width: 1024px) {
    padding-left: 0rem;
    margin: 0;
  }
`;
const CareerImageWrapper = styled.div`
  display: flex;
  @media (max-width: 1024px) {
    display: none;
  }
`;
const SecondaryTitleWrapper = styled(SecondaryHeaderH1)`
  font-size: 35px;
  margin: 2rem 0 2rem 0;
`;
const SearchBlogWrapper = styled.div`
  display: none;
  @media (max-width: 768px) {
    margin: 0 0 2rem 0;
    border-radius: 10px;
    display: flex;
    justify-content: space-between;
    padding: 0 1rem;
    > p {
      font-family: "Lato-Regular";
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      line-height: 28px;
      color: ${colors.dark};
    }
  }
`;
const ResponsiveWrapper = styled.div`
  display: flex;
`;

const NotFound = styled.p`
  display: flex;
  justify-content: center;
  color: ${colors.primary};
`;

export const AdditionalTextWrapper = styled.div`
  padding: 0 2.5rem;
`;

export {
  CareerSectionWrapper,
  CareerSectionTextWrapper,
  CareerSectionParagraphText,
  ContentSectionWrapper,
  FilterSection,
  FilterLabelWrapper,
  CareerCardSectionWrapper,
  CareerCardInnerWrapper,
  CareerImageWrapper,
  SecondaryTitleWrapper,
  SearchBlogWrapper,
  ResponsiveWrapper,
  NotFound,
};
