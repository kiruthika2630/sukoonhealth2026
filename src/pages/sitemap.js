import React from "react";
import SitemapComp from "../components/siteMap";
import OtherLayout from "../layouts/otherLayout";
import { graphql } from "gatsby";
import { Seo } from "../components/SEO";

const Sitemap = () => {
  return (
    <OtherLayout>
      <SitemapComp />
    </OtherLayout>
  );
};
export default Sitemap;

export const Head = () => (
  <Seo
    seoTitle="Sukoon || Sitemap"
    description=""
    siteUrl="https://www.sukoonhealth.com/sitemap/"
  />
);
