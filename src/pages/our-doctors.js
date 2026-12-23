// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";
import DoctorsComponent from "../components/doctors";

import OtherLayout from "../layouts/otherLayout";
import { Seo, sanitizeMetaContent } from "../components/SEO";
import { seoUrlsMatch } from "../utils/siteUrl";

const DEFAULT_PAGE_TITLE =
  "Meet Our Doctors | Team of Clinical Experts at Sukoon";

function OurDoctorsPage() {
  return (
    <OtherLayout>
      <DoctorsComponent />
    </OtherLayout>
  );
}

export default OurDoctorsPage;

export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter(
    (item) => seoUrlsMatch(item.url, "https://www.sukoonhealth.com/our-doctors/")
  );
  let pageSeo = seoData.length ? seoData[0] : {};

  const pageTitle =
    sanitizeMetaContent(pageSeo?.seo?.metaTitle) ||
    sanitizeMetaContent(pageSeo?.title) ||
    DEFAULT_PAGE_TITLE;

  return (
    <>
      <Seo
        title={pageSeo?.title || "Experts Page"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={pageSeo?.url || "https://www.sukoonhealth.com/our-doctors/"}
        image={
          pageSeo?.seo?.metaImage?.url ||
          "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp"
        }
        keywords={pageSeo?.seo?.keywords || "Sukoon Health"}
        seoTitle={pageTitle}
      />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Sukoon Health",
          url: "https://www.sukoonhealth.com/our-doctors/",
          logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719918662/sukoon_logo_dark_1_56eea986e7.png",
          description:
            "A multi-disciplinary approach to treatment recognizes and values the input of medical and allied health professionals in the provision of care. ",
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+918448156500",
              contactType: "Customer Support",
              areaServed: "IN",
              availableLanguage: "English",
            },
            {
              "@type": "ContactPoint",
              telephone: "+911244265238",
              contactType: "Customer Support",
              areaServed: "IN",
              availableLanguage: "English",
            },
            {
              "@type": "ContactPoint",
              email: "admissions@sukoonhealth.com",
              contactType: "Admissions Support",
              areaServed: "IN",
              availableLanguage: "English",
            },
          ],
          address: {
            "@type": "PostalAddress",
            streetAddress: "31, Okhla Phase III, Okhla Industrial Estate",
            addressLocality: "New Delhi",
            addressRegion: "Delhi",
            postalCode: "110020",
            addressCountry: "IN",
          },
          sameAs: [
            "https://www.facebook.com/sukoonhealth",
            "https://www.instagram.com/sukoonhealth",
            "https://www.linkedin.com/company/sukoon-health",
          ],
          foundingDate: "2019",
          memberOf: {
            "@type": "Organization",
            name: "Sukoon Healthcare Services Private Limited",
            legalName: "Sukoon Healthcare Services Pvt. Ltd.",
          },
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query MyOurDoctorsQuery {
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
