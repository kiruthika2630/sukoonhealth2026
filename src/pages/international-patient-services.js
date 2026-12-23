// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";
import OtherLayout from "../layouts/otherLayout";
import InternationalPatientsComponent from "../components/internationalPatients";
import { Seo } from "../components/SEO";
import { seoUrlsMatch } from "../utils/siteUrl";
import { InternationalArray } from "../newDesignComponents/arrayNewData/faqArrayData";

function Internationalpatients() {
  return (
    <OtherLayout inlineCentres>
      <InternationalPatientsComponent faqArrayProp={InternationalArray} />
    </OtherLayout>
  );
}

export default Internationalpatients;
export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter(
    (item) =>
      seoUrlsMatch(item.url, "https://www.sukoonhealth.com/international-patient-services/")
  );
  let pageSeo = seoData.length ? seoData[0] : {};
  return (
    <>
      <Seo
        title={pageSeo?.title || "International Patient Services"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={
          pageSeo?.url ||
          "https://www.sukoonhealth.com/international-patient-services/"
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
          name: "International Patient Services",
          description:
            "Compassionate international patient services for virtual & inpatient mental health treatment in India | Visit Sukoon Health's international patient care",
          provider: {
            "@type": "Organization",
            name: "Sukoon Health",
            url: "https://www.sukoonhealth.com",
            logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719918662/sukoon_logo_dark_1_56eea986e7.png",
          },
          serviceType: "International Patient Services",
          areaServed: "Worldwide",
          url: "https://www.sukoonhealth.com/international-patient-services/",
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
              name: "International Patient Services",
              item: "https://www.sukoonhealth.com/international-patient-services/",
            },
          ],
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query MyInternationalPatientsQuery {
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
