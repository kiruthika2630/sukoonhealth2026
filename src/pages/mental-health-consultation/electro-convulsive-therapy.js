// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";
import OtherLayout from "../../layouts/otherLayout";
import ServicesPageComponent from "../../components/services";
import { Seo } from "../../components/SEO";
import { seoUrlsMatch } from "../../utils/siteUrl";
import { outpatientECT } from "../../newDesignComponents/arrayNewData/faqArrayData";

function index() {
  return (
    <OtherLayout>
      <ServicesPageComponent
        activeTab={2}
        activeService="Electroconvulsive Therapy"
        faqArrayProp={outpatientECT}
      />
    </OtherLayout>
  );
}

export default index;

export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter(
    (item) =>
      seoUrlsMatch(item.url, "https://www.sukoonhealth.com/mental-health-consultation/electro-convulsive-therapy/")
  );
  let pageSeo = seoData.length ? seoData[0] : {};

  return (
    <>
      <Seo
        title={pageSeo?.title || "ECT (Electro Convulsive Therapy)"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={
          pageSeo?.url ||
          "https://www.sukoonhealth.com/mental-health-consultation/electro-convulsive-therapy/"
        }
        image={
          pageSeo?.seo?.metaImage?.url ||
          "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp"
        }
        keywords={pageSeo?.seo?.keywords || "Sukoon Health"}
        seoTitle={pageSeo?.seo?.metaTitle || "Sukoon Health"}
      />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Electro Convulsive Therapy",
          description:
            "Discover how Electroconvulsive Therapy (ECT) treats severe depression, suicidal thoughts & mood disorders. Know ECT safety, cost & benefits at Sukoon in India.",
          provider: {
            "@type": "Organization",
            name: "Sukoon Health",
            url: "https://www.sukoonhealth.com",
            logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719918662/sukoon_logo_dark_1_56eea986e7.png",
          },
          serviceType: "Electro Convulsive Therapy",
          areaServed: "IN",
          url: "https://www.sukoonhealth.com/mental-health-consultation/electro-convulsive-therapy/",
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.sukoonhealth.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Electro Convulsive Therapy",
              item: "https://www.sukoonhealth.com/mental-health-consultation/electro-convulsive-therapy/",
            },
          ],
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query ElectroConvulsiveTherapyQuery {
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
