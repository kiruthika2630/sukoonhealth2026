// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";

import OtherLayout from "../../layouts/otherLayout";
import ServicesPageComponent from "../../components/services";
import { Seo } from "../../components/SEO";
import { seoUrlsMatch } from "../../utils/siteUrl";
import { resiIcuArray } from "../../newDesignComponents/arrayNewData/faqArrayData";
function index() {
  return (
    <OtherLayout>
      <ServicesPageComponent
        activeTab={0}
        activeService="Intensive_Care_Unit"
        faqArrayProp={resiIcuArray}
      />
    </OtherLayout>
  );
}

export default index;

export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter(
    (item) =>
      seoUrlsMatch(item.url, "https://www.sukoonhealth.com/psychiatric-services/psychiatric-intensive-care-unit/")
  );
  let pageSeo = seoData.length ? seoData[0] : {};

  return (
    <>
      <Seo
        title={pageSeo?.title || "Intensive Care Unit"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={
          pageSeo?.url ||
          "https://www.sukoonhealth.com/psychiatric-services/psychiatric-intensive-care-unit/"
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
          name: "Psychiatric Intensive Care Unit",
          description:
            "Sukoon offers intensive psychiatric care in a secure environment for patients experiencing severe mental health crises. Get in touch with us today.",
          provider: {
            "@type": "Organization",
            name: "Sukoon Health",
            url: "https://www.sukoonhealth.com",
            logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719918662/sukoon_logo_dark_1_56eea986e7.png",
          },
          serviceType: "Psychiatric Intensive Care Unit",
          areaServed: "IN",
          url: "https://www.sukoonhealth.com/psychiatric-services/psychiatric-intensive-care-unit/",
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
              item: {
                "@id": "https://www.sukoonhealth.com/",
                name: "Home",
              },
            },
            {
              "@type": "ListItem",
              position: 2,
              item: {
                "@id":
                  "https://www.sukoonhealth.com/psychiatric-services/psychiatric-intensive-care-unit/",
                name: "Psychiatric Intensive Care Unit",
              },
            },
          ],
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query MyICUQuery {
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
