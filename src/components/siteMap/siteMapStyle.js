import styled from "styled-components";
import FlowerBg from "../../newDesignImages/sitemap/sitemapBg_first.png";
import ResponsiveFlowerBg from "../../newDesignImages/sitemap/responsiveBg.png";

const SitemapContainer = styled.section`
  background: #f5f7f68f url(${FlowerBg});
  background-position: center bottom;
  background-repeat: no-repeat;
  position: relative;
  @media (max-width: 600px) {
    background: #f5f7f68f url(${ResponsiveFlowerBg});
    background-position: right bottom;
    background-repeat: no-repeat;
  }
`;
const SitemapMainWrapper = styled.div`
  padding: 2rem 5rem;
  max-width: 1440px;
  margin: 0 auto;
  // @media (max-width: 1300px) {
  //   padding: 2rem 3rem;
  // }
  @media (max-width: 600px) {
    padding: 2rem 1rem 5rem;
  }
`;
const SitemapBackBtnWrapper = styled.div`
  display: flex;
  grid-gap: 0.75rem;
  cursor: pointer;
  width: 75px;
  align-items: center;
  img {
    height: 20px;
  }
  p {
    margin: 0;
    font-family: "Lato-Regular";
    font-weight: 400;
    font-size: 24px;
    line-height: 40px;
    letter-spacing: 0%;
    color: #656565;
  }
  @media (max-width: 600px) {
    p {
      font-size: 16px;
      line-height: 28px;
    }

    img {
      height: 12px;
    }
  }
`;
const SitemapTitleWrapper = styled.div`
  margin: 2.5rem 0;
  @media (max-width: 600px) {
    margin: 2rem 0 2.5rem;
  }
`;
const SitemapFlowerWrapper = styled.img`
  position: absolute;
  top: 0;
  right: 0;
  @media (max-width: 600px) {
    display: none;
  }
`;
const SitemapContentWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  width: 70%;
  padding: 2rem 5rem;
  max-width: 1440px;
  margin: auto;
  // @media (max-width: 1300px) {
  //   padding: 2rem 3rem;
  // }
  @media (max-width: 768px) {
    flex-direction: column;
    width: auto;
    padding: 1rem;
  }
`;
const SitemapContentSubWrapper = styled.div`
  display: flex;
  flex-direction: column;
  h3 {
    font-family: "Lato-Bold";
    font-weight: 700;
    font-size: 16px;
    line-height: 19.2px;
    letter-spacing: 0%;
    color: #13443e;
    display: flex;
    align-items: center;
    grid-gap: 10px;
    margin: 0.25rem 0;
  }
  a {
    font-family: "Lato-Regular";
    font-weight: 400;
    font-size: 16px;
    line-height: 28px;
    letter-spacing: 0px;
    text-decoration: underline;
    color: #656565;
    margin: ${(props) => (props.noMargin ? "0" : "0.25rem 0")};
    text-underline-offset: 4px;
  }
  @media (max-width: 768px) {
    a {
      font-size: 14px;
    }
  }
`;
export {
  SitemapContainer,
  SitemapMainWrapper,
  SitemapBackBtnWrapper,
  SitemapTitleWrapper,
  SitemapFlowerWrapper,
  SitemapContentWrapper,
  SitemapContentSubWrapper,
};
