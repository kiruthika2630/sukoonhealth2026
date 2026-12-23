import styled from "styled-components";

const ChhatarpurCommonWrapper = styled.section`
  // max-width: 1440px;
  // margin: 0 auto;
  .slick-track {
    align-items: center;
  }
`;
const ChhatarpurCardWrapper = styled.div`
  padding: 0rem 2.75rem;
  display: flex;
  border-radius: 10px;
  box-shadow: 0px 0px 16px 0px #0000000d;
  background-color: ${(props) => (props.active ? "#f5f7f6" : "#ffffff")};
  min-height: ${(props) => (props.active ? "532px" : "450px")};
  align-items: center;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 1rem 2rem;
    min-height: ${(props) => (props.active ? "500px" : "420px")};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 1rem 2rem;
    min-height: ${(props) => (props.active ? "500px" : "420px")};
  }
  @media (max-width: 768px) {
    flex-direction: column;
    padding: 0.75rem;
    align-items: center;
    min-height: ${(props) => (props.active ? "auto" : "auto")};
    border-radius: 5px;
    min-width: ${(props) => (props.active ? "300px" : "250px")};
  }
`;
const CommonContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0 0 0 1.75rem;
  h5 {
    font-family: Lato;
    font-size: 36px;
    font-weight: 600;
    line-height: 44px;
    letter-spacing: 0em;
    color: #484848;
    margin: 0 0 1rem;
  }
  p {
    font-family: Lato;
    font-size: 22px;
    font-weight: 400;
    line-height: 38px;
    letter-spacing: 0em;
    color: #656565;
    margin: 0;
    width: 77%;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    h5 {
      font-size:20px;
      line-height: 28px;
    }
    p {
      font-size: 18px;
      line-height: 32px;
      width: 90%;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    h5 {
      font-size: 20px;
      line-height: 28px;
    }
    p {
      font-size: 20px;
      line-height: 36px;
      width: 90%;
    }
  }
  @media (max-width: 768px) {
    padding: 0.75rem 0rem;
    h5 {
      font-size: 16px;
      line-height: 22px;
      margin: 0 0 0.5rem;
    }
    p {
      font-size: 16px;
      line-height: 30px;
      width: 100%;
    }
  }
`;
const CommonWebImage = styled.div`
  display: flex;
  @media (max-width: 768px) {
    display: none;
  }
`;
const CommonMobImage = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: block;
    img {
      width: 275px;
    }
  }
`;
const CommonTitleWrapper = styled.div`
  padding: 0 5.625rem;
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;
export {
  ChhatarpurCommonWrapper,
  ChhatarpurCardWrapper,
  CommonContentWrapper,
  CommonWebImage,
  CommonMobImage,
  CommonTitleWrapper,
};
