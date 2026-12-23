import styled from "styled-components";

const RevolutionarySectionWrapper = styled.section`
  padding: ${(props) =>
    props.noPaddingProp ? "0rem 0rem 3rem" : "0rem 5rem 3.75rem"};
  @media (max-width: 1199px) and (min-width: 768px) {
    padding: 0.5rem 3.125rem 2.5rem;
  }
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;
const RevolutionaryBtnWrapper = styled.div`
  margin: 2.188rem 0 0;
  display: flex;
  justify-content: center;
  @media screen and (max-width: 1199px) and (min-width: 768px) {
    margin: 1.5rem 0 0;
  }
  @media screen and (max-width: 768px) {
    margin-top: 1.25rem;
  }
  button {
    color: #fff;
    background: #13443e;
    width: 149px;
    height: 44px;
    border-radius: 5px;
    font-family: "Lato-Bold";
    font-size: 20px;
    font-weight: 700;
    line-height: 24px;
    border: none;
    cursor: pointer;
    &:hover {
      box-shadow: rgba(33, 33, 33, 0.6) 0px 0px 11px;
    }
  }
  @media screen and (max-width: 1199px) and (min-width: 768px) {
    button {
      font-size: 18px;
      line-height: 22px;
      width: 123px;
      height: 44px;
    }
  }
  @media (max-width: 768px) {
    button {
      font-size: 16px;
      line-height: 20px;
      width: 113px;
      height: 44px;
    }
  }
`;
export { RevolutionarySectionWrapper, RevolutionaryBtnWrapper };
