import styled from "styled-components";

const TreatmentMainWrapper = styled.section`
  padding: ${(props) => (props.disorderPage ? "0 0rem" : "0 5rem")};
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: ${(props) =>
      props.disorderPage ? "0rem" : "0 2.5rem"};
    margin: 0rem 0 0rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: ${(props) =>
      props.disorderPage ? "0rem 3.125rem 1rem 3.125rem" : "0 1rem"};
  }
  @media (max-width: 768px) {
    padding: 0 1rem;
    overflow: hidden;
  }
`;
const LearnMoreCtaWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin: 1.5rem 0 0;
`;

export { TreatmentMainWrapper, LearnMoreCtaWrapper };
