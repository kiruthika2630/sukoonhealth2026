import styled from "styled-components";

const ChhatarpurSpaceDesignWrapper = styled.section`
  padding: 0rem 5.625rem 0.5rem;
  display: flex;
  flex-direction: column;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 5rem 3rem 0.5rem;
  }
  @media (max-width: 1024px) {
    padding: 0rem 3rem;
  }
  @media (max-width: 768px) {
    padding: 0rem 1rem;
  }
`;
const SpaceDesignContentWrapper = styled.div`
  display: flex;
  justify-content: center;
`;
const SpaceImageWrapper = styled.img`
  margin: 2.5rem 0 3rem;
  width: 100%;
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 0rem 0 3rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 0rem 0 3rem;
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
const SpaceResponsiveImageWrapper = styled.img`
  display: none;
  @media (max-width: 768px) {
    display: flex;
    width: 100%;
  }
`;
const SpaceDesignWrapper = styled.div`
  display: flex;
  flex-direction: column;
  @media (max-width: 768px) {
    flex-direction: row;
  }
`;
const SpaceDesignListWrapper = styled.div`
  display: flex;
  justify-content: ${(props) =>
    props.secondRow ? "space-evenly" : "space-around"};
  margin: 0 0 2.5rem;
  p {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 400;
    line-height: 28px;
    letter-spacing: 0.5px;
    text-align: left;
    margin: 0;
    color: #656565;
    display: flex;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    p {
      font-size: 20px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    p {
      font-size: 20px;
    }
  }
  @media (max-width: 768px) {
    flex-direction: column;
    margin: 1rem 0;
    justify-content: flex-start;
    width: 50%;
    p {
      font-size: 14px;
      line-height: 28px;
      margin: 0.75rem 0;
    }
  }
`;
const SpaceDesignDot = styled.img`
  width: 16px;
  height: 16px;
  margin: 0 0.5rem 0 0;
  @media (max-width: 768px) {
    margin: 0.375rem 0.5rem 0 0;
  }
`;
export {
  ChhatarpurSpaceDesignWrapper,
  SpaceImageWrapper,
  SpaceResponsiveImageWrapper,
  SpaceDesignContentWrapper,
  SpaceDesignWrapper,
  SpaceDesignListWrapper,
  SpaceDesignDot,
};
