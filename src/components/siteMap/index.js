import React from "react";
import {
  SitemapBackBtnWrapper,
  SitemapContainer,
  SitemapContentSubWrapper,
  SitemapContentWrapper,
  SitemapFlowerWrapper,
  SitemapMainWrapper,
  SitemapTitleWrapper,
} from "./siteMapStyle";
import BackBtn from "../../newDesignImages/sitemap/back_btn.png";
import Title from "../../newDesignComponents/title";
import FlowerBgSecond from "../../newDesignImages/sitemap/sitemapBg_second.png";
import { SitemapData } from "../../newDesignComponents/arrayNewData/arrayNewData";
export default function SitemapComp() {
  const handleBackClick = () => {
    window.history.back();
  };
  return (
    <>
      <SitemapContainer>
        <SitemapMainWrapper>
          <SitemapBackBtnWrapper onClick={handleBackClick}>
            <img src={BackBtn} alt="back-btn" />
            <p>Back</p>
          </SitemapBackBtnWrapper>
          <SitemapTitleWrapper>
            <Title title="Sitemap" subTitle="" />
          </SitemapTitleWrapper>
        </SitemapMainWrapper>
        <SitemapFlowerWrapper src={FlowerBgSecond} alt="flower-img" />
      </SitemapContainer>

      <SitemapContentWrapper>
        {SitemapData.map((item) => (
          <SitemapContentSubWrapper noMargin={item.noMargin}>
            {item.redirectUrl ? (
              <a href={item.redirectUrl} target="_blank">
                <h3>
                  {item.imageUrl && (
                    <img src={item.imageUrl} alt="header-icon" />
                  )}{" "}
                  {item.heading}
                </h3>
              </a>
            ) : (
              <h3>
                {item.imageUrl && <img src={item.imageUrl} alt="header-icon" />}{" "}
                {item.heading}
              </h3>
            )}
            {item.links.map((link) => (
              <a key={link.name} href={link.redirectUrl} target="_blank">
                {link.name}
              </a>
            ))}
          </SitemapContentSubWrapper>
        ))}
      </SitemapContentWrapper>
    </>
  );
}
