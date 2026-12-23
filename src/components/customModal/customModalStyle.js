import styled from "styled-components";
import { FlexAlignJustifyBetweenContainer } from "../../styles/commonStyle";

const ModalWrappers = styled(FlexAlignJustifyBetweenContainer)`
  margin: 2.5rem 0;
  padding: 0 2rem;
  @media (max-width: 768px) {
    margin: 0rem 0;
    padding: 0 0.5rem;
    justify-content: center;
  }
`;
const BgSection = styled.div`
  background: #f9f9f9;
  box-shadow: 0px 3px 15px rgba(9, 9, 9, 0.05);
  border-radius: 8px;
  @media (max-width: 768px) {
    background: #fff;
    box-shadow: none;
    border-radius: 8px;
  }
`;
const ModalInnerWrapper = styled(BgSection)`
  background: #fff;
  width: 84%;

  @media (max-width: 768px) {
    width: auto;
    padding: 0;
    margin: 0;
  }
  @media (max-width: 768px) {
    max-width: 100%;
  }
`;
const ModalArrowSection = styled(BgSection)`
  position: relative;
  width: 8%;
  height: 543px;
`;
const ModalLeftSection = styled(ModalArrowSection)`
  left: -2rem;
  > img {
    position: absolute;
    top: 0;
    bottom: 0;
    margin: auto;
    cursor: pointer;
    right: -3rem;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;
const ModalRightSection = styled(ModalArrowSection)`
  right: -2rem;
  > img {
    position: absolute;
    top: 0;
    bottom: 0;
    margin: auto;
    cursor: pointer;
    left: -3rem;
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
export {
  ModalWrappers,
  ModalInnerWrapper,
  ModalLeftSection,
  ModalRightSection,
};
