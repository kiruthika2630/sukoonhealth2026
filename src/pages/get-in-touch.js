// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";
import OtherLayout from "../layouts/otherLayout";
import GetInTouchComponent from "../components/getInTouch";
import { Seo } from "../components/SEO";
function GetInTouch() {
  return (
    <OtherLayout inlineCentres inlineContact>
      <GetInTouchComponent />
    </OtherLayout>
  );
}

export default GetInTouch;
export const Head = (props) => {
  // Normalize URLs for comparison (remove trailing slashes, convert to lowercase)
  const normalizeUrl = (url) => {
    if (!url) return "";
    return url
      .toLowerCase()
      .replace(/^https?:\/\/(www\.)?sukoonhealth\.com/i, "https://www.sukoonhealth.com")
      .replace(/\/+$/, "");
  };

  const targetUrl = "https://www.sukoonhealth.com/get-in-touch";
  const normalizedTarget = normalizeUrl(targetUrl);

  // Filter SEO data with flexible URL matching
  let seoData = props.data.allStrapiSeo.nodes.filter((item) => {
    if (!item.url) return false;
    const normalizedItemUrl = normalizeUrl(item.url);
    return normalizedItemUrl === normalizedTarget;
  });

  // If no exact match, try matching by pathname only
  if (seoData.length === 0) {
    seoData = props.data.allStrapiSeo.nodes.filter((item) => {
      if (!item.url) return false;
      try {
        const itemUrl = new URL(item.url);
        return itemUrl.pathname === "/get-in-touch/" || 
               itemUrl.pathname === "/get-in-touch";
      } catch {
        return item.url.includes("get-in-touch");
      }
    });
  }

  let pageSeo = seoData.length ? seoData[0] : {};

  // Debug logging (only in development)
  if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
    console.log("SEO Data from Strapi:", {
      allSeoUrls: props.data.allStrapiSeo.nodes.map(n => n.url),
      matchedSeo: pageSeo,
      targetUrl: targetUrl
    });
  }

  return (
    <>
      <Seo
        title={pageSeo?.title || "Contact us"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={pageSeo?.url || "https://www.sukoonhealth.com/get-in-touch/"}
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
          "@type": "Organization",
          name: "Sukoon Health",
          url: "https://www.sukoonhealth.com/get-in-touch/",
          logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719918662/sukoon_logo_dark_1_56eea986e7.png",
          description:
            "Contact Sukoon Health to book appointments, ask questions, or get expert guidance from our mental health team. Reach out today for personalized support.",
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
              email: "Info@sukoonhealth.com",
              contactType: "General Inquiries",
              areaServed: "IN",
              availableLanguage: "English",
            },
          ],
          address: [
            {
              "@type": "PostalAddress",
              streetAddress: "Sukoon Psychiatry Centre, Plot No: 4P, Sector‑56",
              addressLocality: "Gurugram",
              addressRegion: "Haryana",
              postalCode: "122011",
              addressCountry: "IN",
            },
            {
              "@type": "PostalAddress",
              streetAddress:
                "Sukoon Psychiatry Centre, New BEL Road, 22, 2nd Main Rd, Poornapura",
              addressLocality: "Bengaluru",
              addressRegion: "Karnataka",
              postalCode: "569954",
              addressCountry: "IN",
            },
            {
              "@type": "PostalAddress",
              streetAddress: "Sukoon Recovery Centre, 32‑B, DLF Chhatarpur Farms",
              addressLocality: "New Delhi",
              addressRegion: "Delhi",
              postalCode: "110068",
              addressCountry: "IN",
            },
            {
              "@type": "PostalAddress",
              streetAddress:
                "Sukoon Psychiatry Centre, Lane No 6, Road No. 12, NBT Nagar, Banjara Hills",
              addressLocality: "Hyderabad",
              addressRegion: "Telangana",
              postalCode: "500034",
              addressCountry: "IN",
            },
          ],
          sameAs: [
            "https://www.facebook.com/sukoonhealth",
            "https://www.instagram.com/sukoonhealth",
            "https://www.linkedin.com/company/sukoon-health",
          ],
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query MyContactUsQuery {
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
