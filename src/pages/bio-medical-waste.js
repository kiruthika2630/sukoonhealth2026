import React from "react";
import { graphql } from "gatsby";
import OtherLayout from "../layouts/otherLayout";
import { Seo } from "../components/SEO";
import { seoUrlsMatch } from "../utils/siteUrl";
import BioMedicalWasteComp from "../components/bioMedicalWaste";

export default function BioMedicalWaste() {
  return (
    <OtherLayout>
      <BioMedicalWasteComp />
    </OtherLayout>
  );
}

export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter(
    (item) => seoUrlsMatch(item.url, "https://www.sukoonhealth.com/bio-medical-waste/")
  );
  let pageSeo = seoData.length ? seoData[0] : {};
  return (
    <>
      <Seo
        title={pageSeo?.title || "Bio Medical Waste"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={pageSeo?.url || "https://www.sukoonhealth.com/bio-medical-waste/"}
        image={
          pageSeo?.seo?.metaImage?.url ||
          "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp"
        }
        keywords={pageSeo?.seo?.keywords || "Sukoon Health"}
        seoTitle={pageSeo?.seo?.metaTitle || "Sukoon || Bio Medical Waste"}
      />{" "}
    </>
  );
};

export const query = graphql`
  query MyBioMedicalWasteQuery {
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
