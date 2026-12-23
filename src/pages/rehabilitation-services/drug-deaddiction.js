// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";

import OtherLayout from "../../layouts/otherLayout";
import ServicesPageComponent from "../../components/services";
import { Seo } from "../../components/SEO";
import { seoUrlsMatch } from "../../utils/siteUrl";
import { rehabDrug } from "../../newDesignComponents/arrayNewData/faqArrayData";

function index() {
  return (
    <OtherLayout>
      <ServicesPageComponent
        activeTab={1}
        activeService="Drug_Deaddiction"
        faqArrayProp={rehabDrug}
      />
    </OtherLayout>
  );
}

export default index;

export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter(
    (item) =>
      seoUrlsMatch(item.url, "https://www.sukoonhealth.com/rehabilitation-services/drug-deaddiction/")
  );
  let pageSeo = seoData.length ? seoData[0] : {};

  return (
    <>
      <Seo
        title={pageSeo?.title || "Drug Deacddition"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={
          pageSeo?.url ||
          "https://www.sukoonhealth.com/rehabilitation-services/drug-deaddiction/"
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
          name: "Drug De-Addiction",
          description:
            "Sukoon Health provides personalised treatment plans & therapy methods for drug de-addiction, designed to support individuals on their journey to recovery.",
          provider: {
            "@type": "Organization",
            name: "Sukoon Health",
            url: "https://www.sukoonhealth.com",
            logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719918662/sukoon_logo_dark_1_56eea986e7.png",
          },
          serviceType: "Drug De-Addiction",
          areaServed: "IN",
          url: "https://www.sukoonhealth.com/rehabilitation-services/drug-deaddiction/",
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
              name: "Drug De-Addiction",
              item: "https://www.sukoonhealth.com/rehabilitation-services/drug-deaddiction/",
            },
          ],
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query MyDrugDeaddictionQuery {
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
