import styled from "styled-components";
import { DotItem } from "../testimoialSection/testimonialSectionStyle";

const GurgaonCommonSpaces = styled.div`
  display: flex;
  justify-content: center;
  h5 {
    font-family: "Accanthis-Regular";
    font-size: 40px;
    font-weight: 400;
    line-height: 49px;
    letter-spacing: -0.01em;
    margin: 1rem 0 1rem;
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
const CommonSpaceDotWrapper = styled(DotItem)`
  @media (max-width: 768px) {
    width: 8px;
    height: 8px;
  }
`;
export { CommonSpaceDotWrapper, GurgaonCommonSpaces };
