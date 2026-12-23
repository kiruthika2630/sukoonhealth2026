import styled from "styled-components";

const ContentHeaderWrapper = styled.section`
  padding: 3rem 5rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 3rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 3rem;
  }
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;
const ContentParagraphWrapper = styled.div`
  p {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 400;
    line-height: 40px;
    letter-spacing: 0em;
    color: #656565;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    p {
      font-size: 20px;
      line-height: 36px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    p {
      font-size: 20px;
      line-height: 36px;
    }
  }
  @media (max-width: 768px) {
    p {
      font-size: 18px;
      line-height: 28px;
    }
  }
`;
const ContentSubHeader = styled.div``;
const ContentMapWrapper = styled.div`
  padding: 2rem 0;
  h4 {
    font-family: "Lato-Regular";
    font-size: 32px;
    font-weight: 600;
    line-height: 40px;
    color: #272727;
    margin: 1rem 0;
  }
  h2 {
    font-family: "Lato-Regular";
    font-size: 36px;
    font-weight: 600;
    line-height: 44px;
    color: #272727;
    margin: 1rem 0;
  }
  h5 {
    font-family: "Lato-Regular";
    font-size: 28px;
    font-weight: 600;
    line-height: 40px;
    color: #272727;
    margin: 0;
  }
  ul {
    margin: 0 1.75rem;
  }
  p,
  li {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 400;
    line-height: 40px;
    letter-spacing: 0em;
    color: #656565;
    list-style-type: disc !important;
  }
  span {
    font-family: Lato;
    font-size: 24px;
    font-weight: 700;
    line-height: 40px;
    color: #272727;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    h2 {
      font-size: 28px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    h2 {
      font-size: 28px;
    }
  }
  @media (max-width: 768px) {
    padding: 0;
    h2 {
      font-size: 22px !important;
      line-height: 26.4px !important;
      margin: 0;
    }
    h4 {
      font-size: 20px;
      line-height: 24px;
    }
    p,
    li {
      font-size: 18px;
      line-height: 28px;
    }
    h5 {
      font-size: 18px;
      line-height: 21.6px;
    }
    span {
      font-size: 18px;
      line-height: 28px;
    }
  }
`;
export {
  ContentHeaderWrapper,
  ContentMapWrapper,
  ContentParagraphWrapper,
  ContentSubHeader,
};
