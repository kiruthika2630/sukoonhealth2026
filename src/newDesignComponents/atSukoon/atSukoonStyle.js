import styled from "styled-components";

const AtSukoonWrapper = styled.section`
  padding: 3.75rem 5rem 0rem;
  max-width: 1440px;
  margin: auto;
  > div > h2 + br + p {
    font-size: 24px;
    line-height: 36px;
    margin-bottom: 30px;
  }
  .at-sukoon-flex-wrapper {
    display: flex;
    flex-direction: row;
    grid-gap: 32px;
    margin: 1.5rem 0 0rem;
  }
  p .inner-para {
    margin-top: 0;
    margin-bottom: 6px;
    font-family: Lato-Regular;
    font-size: 20px;
    color: rgb(101, 101, 101);
    font-weight: 400;
    line-height: 30px;
    letter-spacing: 0em;
  }
  p .inner-para:last-child {
    margin-bottom: 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2rem 3.125rem 0;
    margin: 1rem 0;
    align-items: start;
    p .inner-para {
      margin-top: 0;
      margin-bottom: 6px;
      font-size: 18px;
      line-height: 28px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2rem 3.125rem 0;
    p .inner-para {
      margin-top: 0;
      margin-bottom: 6px;
      font-size: 18px;
      line-height: 28px;
    }
  }

  @media (max-width: 950px) {
    .at-sukoon-flex-wrapper {
      flex-direction: column;
    }
  }
  @media (max-width: 768px) {
    padding: 1.25rem 1rem 0rem 1rem;
    .at-sukoon-flex-wrapper {
      align-items: center;
      margin: 0rem 0 0;
    }
  }
`;
const AtSukoonTextWrapper = styled.div`
  width: 100%;
  div {
    margin: 0 0 3rem;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    div {
      margin: 0 0 0rem;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    div {
      margin: 0 0 0rem;
    }
  }
  @media (max-width: 1100px) {
    div {
      width: 95%;
    }
  }
  @media (max-width: 768px) {
    width: 100%;
    div {
      margin: 0 0 1rem;
      width: 100%;
    }
  }
`;
const AtSukoonImageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: start;
  flex: 0 0 37%;
  img {
    border-radius: 10px;
    width: 100%;
    height: 428px;
    aspect-ratio: 16 / 9;
  }
  @media (max-width: 1350px) {
  }
  @media (max-width: 1024px) {
    justify-content: center;
    margin-bottom: 1rem;
  }
  @media (max-width: 1200px) {
    display: none;
    flex: 0 0 auto;
  }
`;

// export const MobileAtSukoonImage = styled(AtSukoonImageWrapper)`
//   display: none;
//   @media (max-width: 950px) {
//     display: flex;
//     width: 100%;
//     img {
//       width: 100%;
//       height: auto;
//     }
//   }
// `;
export const MobileAtSukoonImage = styled(AtSukoonImageWrapper)`
  display: none;
  @media (max-width: 950px) {
    display: flex;
    width: 100%;
    img {
      width: 100%;
      height: auto;
    }
  }
  @media screen and (max-width: 768px) {
    magin-bottom: 0;
  }
  // @media (max-width: 890px) {
  //   img {
  //     width: 800px;
  //     height: 483px;
  //   }
  // }
  // @media (max-width: 850px) {
  //   img {
  //     width: 710px;
  //     height: 426px;
  //   }
  // }

  @media (max-width: 600px) {
    img {
      height: 259px;
    }
  }
  // @media (max-width: 690px) {
  //   img {
  //     width: 600px;
  //     height: 418px;
  //   }
  // }

  // @media (max-width: 650px) {
  //   img {
  //     width: 510px;
  //     height: 323px;
  //   }
  // }
  // @media (max-width: 575px) {
  //   img {
  //     width: 510px;
  //     height: 323px;
  //   }
  // }
  // @media (max-width: 550px) {
  //   img {
  //     width: 100%;
  //     height: auto;
  //   }
  // }
`;
const AtSukoonSecondaryText = styled.div`
  width: 99%;
  h2 {
    width: 90%;
  }
  @media (max-width: 1350px) {
    padding: 0 1rem 0 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 100%;
    h2 {
      line-height: 32px;
      margin: 0 0 1rem;
    }
  }
  @media (max-width: 992px) and (min-width: 951px) {
    width: 100%;
  }
  @media screen and (max-width: 992px) and (min-width: 768px) {
    h2 {
      line-height: 32px;
      margin: 0 0 1rem;
    }
  }
  @media (max-width: 768px) {
    p {
      font-size: 18px;
    }
  }
  @media (max-width: 950px) {
    display: none;
  }
`;
const AtSukoonMobileText = styled.div`
  display: none;
  margin: 1rem 0;
  @media (max-width: 950px) {
    display: block;
    h2 {
      font-size: 18px;
      line-height: 28px;
      font-weight: 600;
      font-family: "Lato-Regular";
      color: #656565;
    }
    p {
      line-height: 30px;
    }
  }
  @media screen and (max-width: 768px) {
    margin-bottom: 6px;
  }
  @media screen and (max-width: 768px) {
    h2 {
      font-size: 18px !important;
      line-height: 24px !important;
    }
  }
  @media screen and (max-width: 768px) {
   p .inner-para {
      font-size: 16px;
      line-height: 24px;
      &:not(:last-child) {
        margin-bottom: 0.688rem;
      }
    }
  }
`;
const MidResponsiveImage = styled(AtSukoonImageWrapper)`
  display: none;
  @media (max-width: 1199px) and (min-width: 992px) {
    display: flex;
    img {
      width: 436px;
      height: 365px;
    }
  }
  @media (max-width: 992px) and (min-width: 951px) {
    display: flex;
    img {
      width: 436px;
      height: 365px;
    }
  }
`;
export {
  AtSukoonWrapper,
  AtSukoonTextWrapper,
  AtSukoonImageWrapper,
  AtSukoonSecondaryText,
  AtSukoonMobileText,
  MidResponsiveImage,
};
