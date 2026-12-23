// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";
import TermsAndConditionsComponent from "../components/termsAndCondition";

import OtherLayout from "../layouts/otherLayout";
import { Seo } from "../components/SEO";
import { seoUrlsMatch } from "../utils/siteUrl";

function TermsAndConditions() {
  return (
    <OtherLayout>
      <TermsAndConditionsComponent />
    </OtherLayout>
  );
}

export default TermsAndConditions;
export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter(
    (item) => seoUrlsMatch(item.url, "https://www.sukoonhealth.com/terms-and-condition/")
  );
  let pageSeo = seoData.length ? seoData[0] : {};

  return (
    <>
      <Seo
        title={pageSeo?.title || "Terms & Conditions"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={
          pageSeo?.url || "https://www.sukoonhealth.com/terms-and-condition/"
        }
        image={
          pageSeo?.seo?.metaImage?.url ||
          "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp"
        }
        keywords={pageSeo?.seo?.keywords || "Sukoon Health"}
        seoTitle={pageSeo?.seo?.metaTitle || "Sukoon Health"}
      />{" "}
    </>
  );
};

export const query = graphql`
  query MyTermsConditionsQuery {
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
