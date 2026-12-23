import styled, { css } from "styled-components";

const ModalSectionWrapper = styled.section`
  width: 850px;
  h3 {
    margin: 0;
    font-family: "Lucida-Regular";
    color: #272727;
    font-size: 36px;
    font-weight: 400;
    line-height: 42px;
    letter-spacing: 0em;
    @media (max-width: 1024px) {
      font-size: 28px;
      line-height: 32px;
    }
  }
  form {
    ${css`
      .css-13cymwt-control {
        height: 68px;
        width: 98%;
      }
      .css-t3ipsp-control {
        height: 68px;
      }
    `}
    >div {
      margin-bottom: 0.5rem;
      gap: 25px;
      justify-content: flex-start;
      > div {
        width: 50%;
      }
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    form {
      ${css`
        .css-13cymwt-control {
          height: 58px;
          width: 98%;
        }
        .css-t3ipsp-control {
          height: 58px;
        }
      `}
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
  }
  @media (max-width: 768px) {
    form {
      ${css`
        .css-13cymwt-control {
          height: 50px;
          width: 100%;
        }
        .css-t3ipsp-control {
          height: 50px;
        }
      `}

      >div {
        > div {
          width: 100%;
        }
      }

      button {
        margin: 1rem 0 0.5rem 0;
      }
    }
  }

  form {
    > div:nth-child(2) {
      > div:nth-child(2) {
        > div {
          width: 100%;
        }
      }
    }
  }
  @media (max-width: 1024px) {
    width: 100%;
  }
`;
const ModalMainSectionWrapper = styled.div`
  margin: ${(props) => (props.margin ? props.margin : "0")};

  @media (max-width: 768px) {
    margin: ${(props) => (props.margin ? "0 10px" : "0")};
    .ReactModal__Overlay--after-open {
      max-width: 100% !important;
    }
  }
`;
export { ModalSectionWrapper, ModalMainSectionWrapper };
