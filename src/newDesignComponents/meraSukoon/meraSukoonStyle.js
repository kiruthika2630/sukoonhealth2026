import styled from "styled-components";

const MeraSukoonmaxWidthWrapper = styled.section`
  max-width: 1440px;
  margin: 16px auto 0 auto;
`;
const MeraSukoonWrapper = styled.section`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 3rem 2rem;
  padding: 0 0 0.9375rem;
  @media (max-width: 1600px) {
    padding: 1rem 2rem 0.9375rem;
  }
  @media (max-width: 1450px) {
    padding: 0.5rem 5rem 0.9375rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0.5rem 3.125rem 0.9375rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 1rem 3.125rem 0.9375rem;
  }
  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 768px) {
    padding: 1rem;
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 360px) {
    grid-template-columns: repeat(1, 1fr);
    place-items: center;
  }

  @media (max-width: 430px) {
    column-gap: 1.5rem;
    row-gap: 1.85rem;
    padding: 0.5rem 1rem 1rem 1rem;
  }
`;

const MeraSukoonImageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  border: ${(props) => (props.onClickModal ? "none" : "1px solid #ececec")};
  padding: ${(props) => (props.onClickModal ? "1.775rem 1.875rem" : "1.775rem 1.875rem")};
  cursor: ${(props) => (props.onClickModal ? "pointer" : "default")};
  border-radius: 10px;
  background-color: ${(props) => (props.onClickModal ? "#f0f7f4" : "#ffffff")};
  max-width: 333px;
  max-height: 160px;
  justify-content: center;
  p {
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: 0em;
    text-align: center;
    margin: 1rem 0 0;
    color: #484848;
    width: 92%;
  }
  img {
    width: 60px;
    height: 60px;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    max-width: 175px;
    padding: 0.35rem 2rem 0.35rem;
    p {
      font-size: 24px;
      line-height: 32px;
      margin: 0;
      width: 100%;
    }
    img {
      width: 50px;
      height: 50px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    max-height: auto;
    max-width: auto;
    padding: 0.35rem 2rem 0.35rem;
    p {
      font-size: 24px;
      line-height: 32px;
      margin: 0;
      width: 100%;
    }
    img {
      width: 50px;
      height: 50px;
    }
  }
  @media (max-width: 768px) {
    padding: 1rem 0rem;
    img {
      height: 34.5px;
      width: 34.5px;
    }
    p {
      font-size: 16px;
      line-height: 22px;
      width: 90%;
    }
  }

  @media (max-width: 430px) {
    height: 100px;
    width: 152px;
    justify-content: center;
  }
  @media (max-width: 360px) {
    width: 100%;
  }
`;
const MeraSukoonTitleWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0 0 0.9375rem;
  button {
    width: 260px;
    height: 60px;
    background-color: #13443e;
    color: #ffffff;
    font-family: "Lato-Bold";
    font-size: 24px;
    font-weight: 700;
    line-height: 32px;
    border-radius: 5px;
    cursor: pointer;
  }
  @media (max-width: 1600px) {
    padding: 1rem 2rem 0.9375rem;
  }
  @media (max-width: 1450px) {
    padding: 0.5rem 5rem 0.9375rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0.5rem 3.125rem 0.9375rem;
    h1 {
      font-size: 32px;
      line-height: 42px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 1rem 3.125rem 0.9375rem;
    h1 {
      font-size: 32px;
      line-height: 42px;
    }
  }
  @media (max-width: 1024px) {
    padding: 1rem 1rem 0.5rem;
    button {
      display: none;
    }
  }
`;
const MeraSukoonSubTitle = styled.p`
  font-family: "Lato-Regular";
  font-size: 20px;
  font-weight: 400;
  line-height: 30px;
  color: #656565;
  margin: 0 0 0rem;
  padding: 0 0 0.9375rem;
  width: 85%;
  @media (max-width: 1600px) {
    padding: 0.75rem 2rem 0;
  }
  @media (max-width: 1450px) {
    padding: 0.5rem 5rem 0.9375rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 1.2rem 3.125rem 0.313rem;
    font-size: 18px;
    line-height: 28px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 1.2rem 3.125rem 0.313rem;
    font-size: 18px;
    line-height: 28px;
  }
  @media (max-width: 768px) {
    padding: 0 1rem;
    width: auto;
    margin: 10px 0;
    font-size: 16px;
    line-height: 24px;
  }
`;

const ContactUsBtnWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  margin-top: 1.375rem;
  @media screen and (max-width: 1199px) {
    margin-top: 1.375rem;
  }
  @media screen and (max-width: 500px) {
    padding: 0 26px;
    margin-top: 5px;
  }
  a {
    color: #ffffff;
    background: #13443e;
    padding: 8px 24px;
    border-radius: 5px;
    font-family: "Lato-Bold";
    font-size: 20px;
    font-weight: 700;
    line-height: 24px;
    text-decoration: none;
    text-align: center;
    &:hover {
      box-shadow: rgba(33, 33, 33, 0.6) 0px 0px 11px;
    }
    @media screen and (max-width: 1199px) {
      padding: 12px 71px;
      font-size: 18px;
      line-height: 20px;
    }
    @media screen and (max-width: 500px) {
      width: 100%;
      font-family: "Lato-Regular";
      font-weight: 600;
      font-size: 16px;
      line-height: 20px;
      padding: 12px;
    }
  }
`;
export {
  MeraSukoonmaxWidthWrapper,
  MeraSukoonWrapper,
  MeraSukoonImageWrapper,
  MeraSukoonTitleWrapper,
  MeraSukoonSubTitle,
  ContactUsBtnWrapper,
};
