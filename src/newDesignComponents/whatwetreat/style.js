import styled, { keyframes, css } from "styled-components";
import { getUrlFromImportPath } from "../../utils/cloudinary";

const GreenLeaves = getUrlFromImportPath(
  "../../newDesignImages/homepage/green-leaves.webp"
);
const GreenLeavesResp = getUrlFromImportPath(
  "../../newDesignImages/homepage/green-leaves-resp.webp"
);

export const WhatWeTreatContainer = styled.section`
  background-image: url(${GreenLeaves});
  max-height: 780px;
  padding: 2.5rem 5rem 0;
  background-size: cover;
  background-repeat: no-repeat;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2rem 3.125rem 1rem;
    min-height: 700px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2rem 3.125rem 1rem;
    min-height: 700px;
  }
  @media (max-width: 768px) {
    background-image: url(${GreenLeavesResp});
    padding: 1.5rem 2rem 2rem;
    min-height: fit-content;
  }
  @media (max-width: 768px) {
    padding: 2.5rem 0rem 2.5rem 1rem;
    min-height: fit-content;
  }
  @media (max-width: 1100px) {
    min-height: fit-content;
  }
`;
export const HeaderContainer = styled.div`
  width: 70%;
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 56%;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    width: 56%;
  }
`;
export const TitleWrapperContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  > div {
    h2,
    p {
      color: #fff;
    }
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
export const BtnWrapper = styled.div`
  @media (max-width: 1199px) and (min-width: 992px) {
    button {
      padding: 0.85rem 1rem;
      font-size: 24px;
      line-height: 32px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    button {
      padding: 0.85rem 1rem;
      font-size: 24px;
      line-height: 32px;
    }
  }
  @media (max-width: 621px) {
    button {
      padding: 1.2rem 0.25rem !important;
      font-size: 14px !important;
    }
  }
  button {
    width: 100%;
    &:hover {
      box-shadow: 0 0 11px #fff;
      color: #fff;
      background-color: #13443e;
    }
  }
`;

export const BodyTreatWrapper = styled.div`
  width: 100%;
  padding: 1.5rem 0 0 0;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0.75rem 0 0 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0.75rem 0 0 0;
  }
  @media (max-width: 768px) {
    display: none;
  }
`;
const Slide_right = keyframes`
from {
  margin-left: -250%;
}
to {
  margin-left: 0%;
}
`;
const Slide_right_init = keyframes`
from {
  margin-left: 0%;
}
to {
  margin-left: -250%;
}
`;
const Slide_left = keyframes`
from {
  margin-left: 250%;
}
to {
  margin-left: 0%;
}
`;
const Slide_left_init = keyframes`
from {
  margin-left: 0%;
}
to {
  margin-left: 250%;
}
`;

export const LeftToRightWrapper = styled.div`
  display: flex;
  gap: 25px;
  padding: 0.313rem 0 1.438rem;
  justify-content: center;
  opacity: ${(props) => (props.animate ? "1" : "0")};
  transition: ${(props) =>
    props.animate ? "opacity 0.5s ease-in" : "opacity 1s ease-in"};
  ${(props) =>
    !props.animate &&
    css`
      margin-left: -250%;
    `}

  animation-name: ${(props) =>
    props.animate
      ? css`
          ${Slide_right}
        `
      : css`
          ${Slide_right_init}
        `};
  animation-duration: 1s;
  transform: translateX(0);
  @media (max-width: 1100px) {
    ${(props) =>
      !props.animate &&
      css`
        margin-left: -350%;
      `}
  }

  @media (max-width: 751px) and (min-width: 601px) {
    flex-wrap: wrap;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0.75rem 0 1rem;
    gap: 28px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0.75rem 0 1rem;
    gap: 28px;
  }
`;

export const TreatCardContainer = styled.div`
  width: 350px;
  min-width: 350px;
  max-height: 220px;
  overflow: hidden;
  background-color: #fff;
  border-radius: 8px;
  padding: 2rem;
  cursor: ${props => props.hasRedirection ? 'pointer' : 'default'};

  @media (max-width: 1199px) and (min-width: 992px) {
    min-width: auto;
    max-height: 170px;
    overflow: hidden;
    padding: 0.75rem 1rem 0.75rem 2rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    min-width: auto;
    max-height: 170px;
    overflow: hidden;
    padding: 0.75rem 1rem 0.75rem 2rem;
  }

  @media (max-width: 1024px) and (min-width: 600px) {
    padding: 1rem;
    min-width: 200px;
    max-height: max-content;
  }
`;

export const TitleTreat = styled.p`
  font-family: "Lato-Regular";
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 4px;
  color: #272727;
  font-weight: 600;
  line-height: 32px;
  letter-spacing: 0em;
  a {
   color: inherit;
   font: inherit;
   text-decoration: underline;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 20px;
    line-height: 28px;
    margin: 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 20px;
    line-height: 28px;
    margin: 0;
  }
  @media (max-width: 768px) {
    font-size: 16px !important;
    margin: 0 0 0.5rem 0;
    line-height: 22px !important;
  }
`;

export const SpanTreat = styled.p`
  font-family: "Lato-Regular";
  font-weight: 400;
  font-size: 18px;
  color: #484848;
  line-height: 28px;
  resize: none;
  line-height: 28px;
  letter-spacing: 0em;
  margin: 0 0 16px;
  a {
    color: #13443e;
    text-decoration: underline;
    font-weight: 700;
    &:hover {
      color: #13443e;
    }
    &:visited {
      color: #13443e;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 14px;
    margin: 0.2rem 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 14px;
    margin: 0.2rem 0;
  }
  @media (max-width: 768px) {
    margin: 1rem 0 0;
    font-size: 14px !important;
    line-height: 22px !important;
  }
`;

export const ResponsiveTitleTreat = styled(TitleTreat)`
  font-size: 22px;
  line-height: 32px;
  color: #272727;
`;

export const ResponsiveSpanTreat = styled(SpanTreat)`
  color: #656565;
  font-size: 14px;
  line-height: 24px;
  @media (max-width: 1024px) {
    margin: 0;
  }
`;

export const RightToLeftWrapper = styled(LeftToRightWrapper)`
  animation-name: ${(props) =>
    props.animate
      ? css`
          ${Slide_left}
        `
      : css`
          ${Slide_left_init}
        `};
  animation-duration: 1s;
  transform: translateX(0);
`;
const fadeIn = keyframes`
0% { opacity: 0; }
  100% { opacity: 1; }
`;

const fadeOut = keyframes`
0% { opacity: 1; }
  100% { opacity: 0; }
`;
export const ViewAllDiv = styled.div`
  margin: 1rem 0 0 0;
  text-align: center;
  padding: 0 0 1rem;
  a {
    color: #fff;
    display: flex;
    justify-content: center;
    ${(props) =>
      !props.animate &&
      css`
        opacity: 0;
      `}
    gap: 15px;
    animation-name: ${(props) =>
      props.animate
        ? css`
            ${fadeIn}
          `
        : css`
            ${fadeOut}
          `};
    animation-duration: 3s;
  }
  font-family: "Lato-Regular";
  font-size: 24px;
  font-weight: 700;
  line-height: 32px;

  @media (max-width: 1250px) {
    padding-bottom: 20px;
  }
`;

export const ResponsiveHeaderContainer = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
    padding: 1rem 15px;
  }
`;

export const ResponsiveBodyWrapper = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
    width: 100%;
    max-height: 406px;
  }
`;
export const ResponsiveCardWrapper = styled.div`
  display: flex;
  gap: 15px;
  overflow-x: scroll;
  > div {
    background-color: #fff;
    padding: 2rem 1.5rem 0 2rem;
    min-width: 200px;
    max-width: 246px;
    min-height: 235px;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    justify-content: start;
    
    &.clickable {
      cursor: pointer;
    }
  }
  @media (max-width: 1024px) {
    div {
      padding: 1rem 1rem 0;
    }
  }
`;

export const ResponsiveCardFooterWrapper = styled.div`
  display: flex;
  padding: 1.5rem 1.25rem 1.5rem 0.25rem;
  justify-content: space-between;
  align-items: center;
  > button {
    padding: 1rem 2rem;
  }
  > div {
    border: 2px solid #fff;
    border-radius: 4px;
    padding: 0rem 4rem;
    > p {
      font-family: "Lato-Regular";
      font-size: 14px;
      line-height: 24px;
      font-weight: 600;

      a {
        color: #ffffff;
        font-size: 14px;
        line-height: 24px;
        font-weight: 500;
      }
    }
  }
  @media (max-width: 768px) {
    justify-content: center;
    padding: 1.875rem 1.25rem 0rem 0;
    button {
      padding: 0.7rem 1.5rem;
      font-size: 16px;
      line-height: 20px;
      background-color: #13443e;
      color: #fff;
    }
    > div {
      padding: 0 3.5rem;
      height: 48px;
    }
  }

  @media (max-width: 360px) {
    button {
      padding: 1rem;
      background-color: #fff;
      color: #656565;
    }
    > div {
      padding: 0 2.5rem;
      > p {
        margin: 0;
        padding: 0.75rem 0;
      }
    }
  }
  @media (max-width: 320px) {
    > div {
      padding: 0 2rem;
      display: flex;
      align-items: center;
      > p {
        padding: 0;
      }
    }
  }
`;
export const modalStyle = {
  overlay: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "33333",
  },
  content: {
    background: "#F0F7F4",
    boxShadow: "0px 0px 24px 0px #00000012",
    borderRadius: "10px",
    maxWidth: "1200px",
    position: "static",
    maxHeight: "92vh",
    padding: "2rem",
    boxSizing: "border-box",
    border: "1px solid #E0E0E0",
  },
};
