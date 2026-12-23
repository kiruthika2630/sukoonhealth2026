// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";
import FaqDetailComponent from "../components/faqDetail";

import OtherLayout from "../layouts/otherLayout";
import { Seo } from "../components/SEO";
import { seoUrlsMatch } from "../utils/siteUrl";
import { FAQ_PAGE_SCHEMA } from "../data/faqPageSchema";

const FaqDetailPage = () => {
  return (
    <OtherLayout>
      <FaqDetailComponent />
    </OtherLayout>
  );
};

export default FaqDetailPage;

export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter(
    (item) => seoUrlsMatch(item.url, "https://www.sukoonhealth.com/faqs/")
  );
  let pageSeo = seoData.length ? seoData[0] : {};
  return (
    <>
      <Seo
        title={pageSeo?.title || "FAQ"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={pageSeo?.url || "https://www.sukoonhealth.com/faqs/"}
        image={
          pageSeo?.seo?.metaImage?.url ||
          "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp"
        }
        keywords={pageSeo?.seo?.keywords || "Sukoon Health"}
        seoTitle={pageSeo?.seo?.metaTitle || "Sukoon Health"}
      />
      <script type="application/ld+json">
        {JSON.stringify(FAQ_PAGE_SCHEMA)}
      </script>
    </>
  );
};

export const query = graphql`
  query MyFAQQuery {
    allStrapiSeo {
      nodes {
        title
        url
        seo {
          metaTitle
          metaDescription
          keywords
          metaImage {
            url
          }
          metaViewport
        }
      }
    }
  }
`;
