// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";
import OtherLayout from "../layouts/otherLayout";
import GurgaonPageComponent from "../components/facilityPage/gurgaon";
import { gurgaonFaqArray } from "../newDesignComponents/arrayNewData/faqArrayData";
import { Seo } from "../components/SEO";

const GurgaonPage = () => {
  return (
    <OtherLayout>
      <GurgaonPageComponent />
    </OtherLayout>
  );
};

export default GurgaonPage;

export const Head = (props) => {
  const seoNodes = props?.data?.allStrapiSeo?.nodes || [];
  // Normalize URLs for comparison (remove trailing slashes, convert to lowercase)
  const normalizeUrl = (url) => {
    if (!url) return "";
    return url
      .toLowerCase()
      .replace(/^https?:\/\/(www\.)?sukoonhealth\.com/i, "https://www.sukoonhealth.com")
      .replace(/\/+$/, "");
  };

  const targetUrl = "https://www.sukoonhealth.com/psychiatric-hospital-in-gurgaon";
  const normalizedTarget = normalizeUrl(targetUrl);

  // Filter SEO data with flexible URL matching
  let seoData = seoNodes.filter((item) => {
    if (!item.url) return false;
    const normalizedItemUrl = normalizeUrl(item.url);
    return normalizedItemUrl === normalizedTarget;
  });

  // If no exact match, try matching by pathname only
  if (seoData.length === 0) {
    seoData = seoNodes.filter((item) => {
      if (!item.url) return false;
      try {
        const itemUrl = new URL(item.url);
        return itemUrl.pathname === "/psychiatric-hospital-in-gurgaon/" || 
               itemUrl.pathname === "/psychiatric-hospital-in-gurgaon";
      } catch {
        return item.url.includes("psychiatric-hospital-in-gurgaon");
      }
    });
  }

  let pageSeo = seoData.length ? seoData[0] : {};

  // Debug logging (only in development)
  if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
    console.log("SEO Data from Strapi:", {
      allSeoUrls: seoNodes.map(n => n.url),
      matchedSeo: pageSeo,
      targetUrl: targetUrl
    });
  }

  return (
    <>
      <Seo
        title={pageSeo?.title || "Sukoon Psychiatric Center - gurgaon"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={
          pageSeo?.url ||
          "https://www.sukoonhealth.com/psychiatric-hospital-in-gurgaon/"
        }
        image={
          pageSeo?.seo?.metaImage?.url ||
          "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp"
        }
        keywords={pageSeo?.seo?.keywords || "Sukoon Health"}
        seoTitle={pageSeo?.seo?.metaTitle || pageSeo?.title || "Sukoon Psychiatric Center - gurgaon"}
      />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalBusiness",
          "@id": "https://www.sukoonhealth.com/psychiatric-hospital-in-gurgaon/#medicalbusiness",
          name: "Sukoon Health – Psychiatric Hospital in Gurgaon",
          url: "https://www.sukoonhealth.com/psychiatric-hospital-in-gurgaon/",
          logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719917813/sukoon_logo_dark_1_9cc0d65be8.png",
          image: "https://www.sukoonhealth.com/static/gurgaon-bg-4c354bce9f237e9712f072d1669890ad.jpg",
          description:
            "Book an appointment with experienced psychiatrists in Gurgaon and receive in-patient and outpatient services, such as alcohol deaddiction, drug detox, & more.",
          telephone: "+91-8448156500",
          email: "admissions@sukoonhealth.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Gurgaon",
            addressRegion: "Haryana",
            addressCountry: "IN",
          },
          areaServed: {
            "@type": "City",
            name: "Gurgaon",
          },
          sameAs: [
            "https://www.facebook.com/sukoonhealth",
            "https://www.instagram.com/sukoonhealth",
            "https://www.linkedin.com/company/sukoon-health/",
          ],
          parentOrganization: {
            "@id": "https://www.sukoonhealth.com/#medicalbusiness",
          },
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
              name: "Psychiatric Hospital in Gurgaon",
              item: "https://www.sukoonhealth.com/psychiatric-hospital-in-gurgaon/",
            },
          ],
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: gurgaonFaqArray.map(({ attributes }) => ({ "@type": "Question", name: attributes.title, acceptedAnswer: { "@type": "Answer", text: attributes.answer } })),
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query MyGurgaonQuery {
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





