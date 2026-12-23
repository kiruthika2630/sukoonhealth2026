import styled, { keyframes, css } from "styled-components";
import { getUrlFromImportPath } from "../../utils/cloudinary";

const GreenLeaves = getUrlFromImportPath(
  "../../newDesignImages/homepage/green-leaves.webp"
);
const GreenLeavesResp = getUrlFromImportPath(
  "../../newDesignImages/homepage/green-leaves-resp.webp"
);

export const HowWeSupportWrapper = styled.div`
  background-image: url(${GreenLeaves});
  max-height: 980px;
  background-size: cover;
  background-repeat: no-repeat;
  @media (max-width: 1199px) and (min-width: 992px) {
    min-height: 700px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    min-height: 700px;
  }
  @media (max-width: 768px) {
    background-image: url(${GreenLeavesResp});
    min-height: fit-content;
    padding-bottom: 2rem;
  }
`;

export const HowWeSupportContainer = styled.section`
  padding: 1.5rem 5rem 3.75rem;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 2rem 3.125rem 1.5rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 2rem 3.125rem 1.5rem;
  }
  @media (max-width: 768px) {
    padding: 2.5rem 0rem 0rem 1rem;
  }
`;

export const HeaderContainer = styled.div`
  width: ${({ disorderPage }) => (disorderPage ? "100%" : "70%")};
  @media (max-width: 1199px) and (min-width: 992px) {
    width: ${({ disorderPage }) => (disorderPage ? "100%" : "56%")};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    width: ${({ disorderPage }) => (disorderPage ? "100%" : "56%")};
  }
`;

export const DescriptionText = styled.p`
  font-family: "Lato-Regular";
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0px;
  color: #fff;
  margin-top: 16px;
  max-width: 90%;
  a {
    color: rgb(19, 68, 62);
    text-decoration: underline;
    font-weight: 600;
    &:hover,
    &:visited {
      color: rgb(19, 68, 62);
    }
  }
  @media (max-width: 768px) {
    max-width: 100%;
    margin-top: 12px;
    font-size: 14px;
    line-height: 22px;
    color: #656565;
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
  margin: 1.5rem auto 0;
  max-width: 280px;
  text-align: center;
  ${({ $mobileOnly }) =>
    $mobileOnly &&
    css`
      display: none;
      @media (max-width: 768px) {
        display: block;
      }
    `}
  @media (max-width: 1199px) and (min-width: 992px) {
    button,
    .learnMoreCta {
      padding: 0.85rem 1rem;
      font-size: 24px;
      line-height: 32px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    button,
    .learnMoreCta {
      padding: 0.85rem 1rem;
      font-size: 24px;
      line-height: 32px;
    }
  }
  @media (max-width: 621px) {
    button,
    .learnMoreCta {
      padding: 1.2rem 0.25rem !important;
      font-size: 14px !important;
    }
  }
  button,
  .learnMoreCta {
    width: 100%;
    box-sizing: border-box;
  }
  button {
    &:hover {
      box-shadow: 0 0 11px #fff;
      color: #fff;
      background-color: #13443e;
    }
  }
`;

export const LearnMoreCtaLink = styled.a`
  display: inline-block;
  background-color: #13443e;
  color: #fff !important;
  border: 1px solid #13443e;
  border-radius: 6px;
  font-family: "Lato-Regular", sans-serif;
  font-weight: 700;
  font-size: 20px;
  line-height: 24px;
  padding: 9px 38px;
  text-decoration: none;
  cursor: pointer;
  &:hover {
    box-shadow: 0 0 11px #fff;
    color: #fff !important;
    background-color: #13443e;
  }
  @media screen and (max-width: 1199px) and (min-width: 768px) {
    font-size: 18px;
    line-height: 22px;
    padding: 11px 27px;
  }
  @media screen and (max-width: 768px) {
    font-size: 16px;
    line-height: 20px;
    padding: 11px 27px;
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

export const TopRowWrapper = styled.div`
  display: flex;
  gap: 25px 50px;
  padding: 0.313rem 0 1.875rem;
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
    gap: 57px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0.75rem 0 1rem;
    gap: 57px;
  }
`;

export const SupportCardContainer = styled.div`
  width: 585px;
  min-width: 585px;
  max-height: 270px;
  overflow: hidden;
  background-color: #fff;
  border-radius: 8px;
  padding: 1.25rem 0.938rem;
  cursor: ${(props) => (props.hasRedirection ? "pointer" : "default")};
  @media screen and (max-width: 1300px) and (min-width: 1200px) {
    width: 500px;
    min-width: 500px;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    min-width: auto;
    max-height: 230px;
    overflow: hidden;
    padding: 1rem 1rem 0.75rem 1rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    min-width: auto;
    max-height: 230px;
    overflow: hidden;
    padding: 1rem 1rem 0.75rem 1rem;
  }
  @media (max-width: 1024px) and (min-width: 600px) {
    padding: 1rem;
    min-width: 200px;
    max-height: max-content;
  }
`;

export const TitleFlexWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`;

export const TitleNumber = styled.span`
  background-color: #13443e;
  color: #ffffff;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 2px solid #13443e;
  // font-family: "Lato-Semibold";
  // font-weight: 600;
  font-size: 20px;
  line-height: 24px;
  @media screen and (max-width: 1199px) {
    width: 30px;
    height: 30px;
    font-size: 18px;
    line-height: 24px;
  }
  @media screen and (max-width: 768px) {
    font-size: 16px;
    line-height: 24px;
    width: 24px;
    height: 24px;
  }
`;

export const TitleSupport = styled.p`
  font-family: "Lato-Bold";
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 4px;
  color: #272727;
  font-weight: 600;
  line-height: 32px;
  letter-spacing: 0em;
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
    line-height: 22px !important;
  }
`;

export const SpanSupport = styled.p`
  font-family: "Lato-Regular";
  font-weight: 400;
  font-size: 18px;
  color: #272727;
  line-height: 28px;
  resize: none;
  line-height: 28px;
  letter-spacing: 0em;
  margin: 5px 0 16px;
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
    font-size: 16px;
    line-height: 24px;
    margin-top: 10px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 16px;
    line-height: 24px;
    margin-top: 10px;
  }
  @media (max-width: 768px) {
    margin: 1rem 0 0;
    font-size: 14px !important;
    line-height: 22px !important;
  }
`;

export const ResponsiveTitleSupport = styled(TitleSupport)`
  font-size: 22px;
  line-height: 32px;
  color: #272727;
`;

export const ResponsiveSpanSupport = styled(SpanSupport)`
  color: #272727;
  font-size: 14px;
  line-height: 24px;
  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: 16px;
    line-height: 24px;
    margin-top: 10px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: 16px;
    line-height: 24px;
    margin-top: 10px;
  }
  @media (max-width: 768px) {
    margin: 0.5rem 0 0;
    font-size: 14px !important;
    line-height: 22px !important;
  }
`;

export const BottomRowWrapper = styled(TopRowWrapper)`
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
  padding-bottom: 0;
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
    padding: 1.875rem 15px 0.5rem;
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
    @media screen and (max-width: 768px) {
      min-width: 288px;
      max-width: 288px;
    }
  }
  @media (max-width: 1024px) {
    > div {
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

export const ListWrapper = styled.ul``;

export const ListItem = styled.li`
  display: flex;
  flex-wrap: nowrap;
  align-items: baseline;
  gap: 8px;
  color: #656565;
  font-family: "Lato-Regular";
  font-weight: 400;
  font-style: Regular;
  font-size: 18px;
  leading-trim: NONE;
  line-height: 28px;
  letter-spacing: 0px;
  &:not(:last-child) {
    margin-bottom: 15px;
  }
  @media screen and (max-width: 1199px) {
    font-size: 16px;
    line-height: 24px;
  }
  img {
    position: relative;
    top: 1px;
    @media screen and (max-width: 1199px) {
      top: 3px;
    }
  }
`;
