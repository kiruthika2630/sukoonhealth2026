import styled from "styled-components";

const RecoveryMainContainer = styled.section`
  padding: 1rem 0rem 1.5rem;
  h3 {
    font-family: "Lucida-Bold";
    font-weight: 700;
    font-size: 50px;
    line-height: 60px;
    letter-spacing: 0em;
    color: #272727;
    margin: 0 0 2.5rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0rem 3rem 1.5rem;
    h3 {
      font-size: 28px;
      line-height: 36px;
      margin: 0 0 1rem;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0rem 3rem 1.5rem;
    h3 {
      font-size: 44px;
      margin: 0 0 1rem;
    }
  }
  @media (max-width: 768px) {
    padding: 0rem;
    h3 {
      font-size: 24px;
      line-height: 32px;
      margin: 1rem 0;
    }
  }
  @media (max-width: 375px) {
    h3 {
      font-size: 20px;
      line-height: 28px;
    }
  }
`;
const RecoverySubTitle = styled.div`
  h5 {
    font-family: "Lato-Regular";
    font-size: 36px;
    font-weight: 600;
    line-height: 44px;
    letter-spacing: 0em;
    color: #484848;
    margin: 0;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 400;
    line-height: 40px;
    letter-spacing: 0em;
    color: #656565;
    margin: 1rem 0 2rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    h5 {
      font-size: 20px;
      line-height: 28px;
    }
    p {
      font-size: 18px;
      line-height: 32px;
      margin: 0.75rem 0 2rem;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    h5 {
      font-size: 30px;
      line-height: 44px;
    }
    p {
      font-size: 20px;
      line-height: 24px;
    }
  }
  @media (max-width: 768px) {
    h5 {
      font-size: 20px;
      line-height: 28px;
    }
    p {
      font-size: 16px;
      line-height: 24px;
      margin: 0.5rem 0;
    }
  }
  @media (max-width: 375px) {
    h5 {
      font-size: 16px;
      line-height: 22px;
    }
    p {
      font-size: 16px;
      line-height: 30px;
    }
  }
`;
const CardMainWrapper = styled.div`
  display: flex;
  flex-direction: row;
  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;
const CardContentWrapper = styled.div`
  background-color: #f0f7f4;
  border-radius: 10px;
  margin: 0 1.5rem 0 0;
  padding: ${(props) =>
    props.customWidth ? "2.5rem 1rem 1rem" : "2.5rem 1rem 1rem"};
  width: ${(props) => (props.customWidth ? "100%" : "100%")};
  // height: ${(props) => (props.customWidth ? "auto" : "auto")};
  min-width: 364px;
  h5 {
    font-family: "Lato-Bold";
    font-size: 24px;
    font-weight: 700;
    line-height: 32px;
    letter-spacing: 0em;
    color: #13443e;
    margin: 0;
  }
  p {
    font-family: "Lato-Regular";
    font-size: 22px;
    font-weight: 400;
    line-height: 38px;
    letter-spacing: 0em;
    text-align: left;
    color: #656565;
  }
  a {
    text-decoration: underline;
    color: #13443e;
    font-weight: 700;
    &:hover {
      text-decoration: underline;
    }
    &:visited {
      color: #13443e;
    }
  }
  @media (max-width: 1400px) {
    min-width: auto;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2rem 1.25rem 0.5rem;
    h5 {
      font-size: 20px;
      line-height: 28px;
    }
    p {
      font-size: 18px;
      line-height: 32px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2rem 1.25rem 0.5rem;
    p {
      font-size: 20px;
      line-height: 36px;
    }
  }
  @media (max-width: 1024px) {
    background-color: #fff;
  }
  @media (max-width: 768px) {
    margin: 0.5rem 0;
    padding: 0;
    width: auto;
    height: auto;
    h5 {
      font-family: "Lucida-Regular";
      font-size: 34px;
      font-weight: 400;
      line-height: 40px;
      display: flex;
    }
    p {
      font-size: 16px;
      line-height: 26px;
      margin: 0.5rem 0 0;
    }
  }
  @media (max-width: 375px) {
    h5 {
      font-size: 16px;
      line-height: 22px;
    }
    p {
      font-size: 16px;
      line-height: 30px;
    }
  }
`;
const RecoverySubSection = styled.div`
  display: flex;
  flex-direction: column;
  margin: 3rem 0 0;
  p {
    font-family: "Lato-Regular";
    font-size: 22px;
    font-weight: 400;
    line-height: 38px;
    letter-spacing: 0em;
    color: #656565;
    width: 95%;
    margin: 1.5rem 0 0.75rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 0.75rem 0 0;
    p {
      font-size: 20px;
      line-height: 24px;
      margin: 1.5rem 0 2.5rem;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    p {
      font-size: 20px;
      line-height: 24px;
    }
  }
  @media (max-width: 768px) {
    margin: 0;
    p {
      font-size: 16px;
      line-height: 26px;
      margin: 0.5rem 0;
    }
  }
`;
const RecoveryImageWrapper = styled.img`
  @media (max-width: 1024px) {
    display: none;
  }
`;
const ResponsiveRecoveryImage = styled.img`
  display: none;
  @media (max-width: 1024px) {
    display: flex;
  }
`;
const DotRecovery = styled.span`
  @media (max-width: 1024px) {
    display: none;
  }
`;
const LineRecovery = styled.span`
  display: none;
  @media (max-width: 1024px) {
    display: flex;
    margin: 0 0.5rem;
    img {
      width: 100%;
    }
  }
`;
export {
  RecoveryMainContainer,
  RecoverySubTitle,
  CardMainWrapper,
  CardContentWrapper,
  RecoverySubSection,
  RecoveryImageWrapper,
  ResponsiveRecoveryImage,
  DotRecovery,
  LineRecovery,
};
