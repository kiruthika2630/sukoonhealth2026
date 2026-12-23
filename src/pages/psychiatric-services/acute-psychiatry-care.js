// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";

import OtherLayout from "../../layouts/otherLayout";
import ServicesPageComponent from "../../components/services";
import { Seo } from "../../components/SEO";
import { seoUrlsMatch } from "../../utils/siteUrl";
import { resiAcuteArray } from "../../newDesignComponents/arrayNewData/faqArrayData";
import residentialBanner from "../../images/services/residential_banner_web.webp";

function index() {
  return (
    <OtherLayout>
      <ServicesPageComponent
        activeTab={0}
        activeService="Acute Psychiatry Care"
        faqArrayProp={resiAcuteArray}
      />
    </OtherLayout>
  );
}

export default index;

export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter(
    (item) =>
      seoUrlsMatch(item.url, "https://www.sukoonhealth.com/psychiatric-services/acute-psychiatry-care/")
  );
  let pageSeo = seoData.length ? seoData[0] : {};
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={residentialBanner}
        fetchpriority="high"
      />
      <Seo
        title={pageSeo?.title || "Acute psychiatry care"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={
          pageSeo?.url ||
          "https://www.sukoonhealth.com/psychiatric-services/acute-psychiatry-care/"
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
  query MyAcutePsychiatryCareQuery {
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
