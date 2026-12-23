import styled from "styled-components";
import { FlexContainer } from "../../styles/commonStyle";

import variables from "../../styles/variables";

const { colors } = variables;

const AwardCardWrapper = styled(FlexContainer)`
  display: flex;
  flex-direction: row;
  background: ${colors.light};
  // align-items: flex-end;
  // box-shadow: 0px 0px 9px rgba(0, 0, 0, 0.25);
  border-radius: 10px;
  padding: 0 1rem;
  height: 146px;
  // width: 400px;
  z-index: 2;
  position: relative;
  margin: 0 0 2rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    justify-content: space-between;
    min-width: 368px;
    box-shadow: none;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    justify-content: space-between;
    min-width: 368px;
    box-shadow: none;
  }
  @media (max-width: 768px) {
    width: 38%;
    margin: 4rem 0;
    box-shadow: none;
  }

  @media (max-width: 768px) {
    width: 236px;
    height: 110px;
    margin: 0 0 1.5rem;
    border-radius: 8px;
    padding: 0 0 0 0.5rem;
    > img {
      height: 152px;
      width: 162px;
      top: -70px !important;
    }
  }
  > img {
    max-width: 300px;
    position: absolute;
    left: 0;
    right: 0;
    margin-left: auto;
    margin-right: auto;
    top: -110px;
    bottom: 110px;
  }
  @media (max-width: 600px) {
    margin: 0px 0px 1.5rem 24px;
    // width: auto;
    box-shadow: 0px;
  }
`;
const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 72%;
  // padding-bottom: 2.5rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 58%;
    justify-content: space-between;
    margin: 1.25rem 0 1.25rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    width: 58%;
  }
`;
const HeadingStyle = styled.p`
  font-family: "Lato-Regular";
  font-size: 20px;
  font-weight: 600;
  line-height: 32px;
  letter-spacing: 0em;
  margin-bottom: 0;
  color: #272727;

  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 24px;
  }
`;
const ContentText = styled.p`
  font-family: "Lato-Regular";
  font-size: 20px;
  font-weight: 500;
  line-height: 32px;
  letter-spacing: 0em;
  color: #484848;
  margin: 0;
  // width: 80%;
  @media (max-width: 768px) {
    font-size: 16px;
    line-height: 24px;
    width: 100%;
  }
`;

export const ImageWrapper = styled.div`
  display: flex;
  width: 50%;
  > div {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    align-items: center;
    flex-direction: row;
    > img {
      width: 110px;
      height: 110px;
      object-fit: fill;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    width: auto;

    > div {
      > img {
        width: 118px;
        height: 118px;
      }
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    > div {
      > img {
        width: 118px;
        height: 118px;
      }
    }
  }
  @media (max-width: 768px) {
    > div {
      img {
        width: 86px;
        height: 86px;
      }
    }
  }
`;

export { AwardCardWrapper, TextWrapper, HeadingStyle, ContentText };
