// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";

import OtherLayout from "../../layouts/otherLayout";
import ServicesPageComponent from "../../components/services";
import { Seo } from "../../components/SEO";
import { seoUrlsMatch } from "../../utils/siteUrl";
import { outpatientMentalHealth } from "../../newDesignComponents/arrayNewData/faqArrayData";

function index() {
  return (
    <OtherLayout>
      <ServicesPageComponent
        activeTab={2}
        activeService="Counselling_Psychology"
        faqArrayProp={outpatientMentalHealth}
      />
    </OtherLayout>
  );
}

export default index;

export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter(
    (item) =>
      seoUrlsMatch(item.url, "https://www.sukoonhealth.com/mental-health-consultation/mental-health-counselling-services/")
  );
  let pageSeo = seoData.length ? seoData[0] : {};

  return (
    <>
      <Seo
        title={pageSeo?.title || "Counselling Psychology"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={
          pageSeo?.url ||
          "https://www.sukoonhealth.com/mental-health-consultation/mental-health-counselling-services/"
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
          name: "Mental Health Counselling Services",
          description:
            "Our psychologists and mental health therapists help individuals and families cope with life situations that may be overwhelming and challenging.",
          provider: {
            "@type": "Organization",
            name: "Sukoon Health",
            url: "https://www.sukoonhealth.com",
            logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719918662/sukoon_logo_dark_1_56eea986e7.png",
          },
          serviceType: "Mental Health Counselling Services",
          areaServed: "IN",
          url: "https://www.sukoonhealth.com/mental-health-consultation/mental-health-counselling-services/",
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
              name: "Mental Health Counselling Services",
              item: "https://www.sukoonhealth.com/mental-health-consultation/mental-health-counselling-services/",
            },
          ],
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query MyCounsellingPsychologyQuery {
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
