// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";
import OtherLayout from "../layouts/otherLayout";
import BengaluruHospital from "../newDesignComponents/bengaluruHospital";
import { faqs } from "../newDesignComponents/bengaluruHospital/content";
import { Seo } from "../components/SEO";

const BengaluruPage = ({data}) => {
  return (
    <OtherLayout inlineCentres inlineContact>
      <div className="sk-home">
        <BengaluruHospital members={data.allStrapiTeamMember.nodes} groups={data.allStrapiMultidisciplinaryTeam.nodes} />
      </div>
    </OtherLayout>
  );
};

export default BengaluruPage;

export const Head = (props) => {
  // Normalize URLs for comparison (remove trailing slashes, convert to lowercase)
  const normalizeUrl = (url) => {
    if (!url) return "";
    return url
      .toLowerCase()
      .replace(/^https?:\/\/(www\.)?sukoonhealth\.com/i, "https://www.sukoonhealth.com")
      .replace(/\/+$/, "");
  };

  const targetUrl = "https://www.sukoonhealth.com/psychiatric-hospital-in-bengaluru";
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
        return itemUrl.pathname === "/psychiatric-hospital-in-bengaluru/" || 
               itemUrl.pathname === "/psychiatric-hospital-in-bengaluru";
      } catch {
        return item.url.includes("psychiatric-hospital-in-bengaluru");
      }
    });
  }

  let pageSeo = seoData.length ? seoData[0] : {};

  return (
    <>
      <Seo
        title={pageSeo?.title || "Sukoon Psychiatric Center - Bengaluru"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={
          pageSeo?.url ||
          "https://www.sukoonhealth.com/psychiatric-hospital-in-bengaluru/"
        }
        image={
          pageSeo?.seo?.metaImage?.url ||
          "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp"
        }
        keywords={pageSeo?.seo?.keywords || "Sukoon Health"}
        seoTitle={pageSeo?.seo?.metaTitle || pageSeo?.title || "Sukoon Psychiatric Center - Bengaluru"}
      />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalBusiness",
          "@id":
            "https://www.sukoonhealth.com/psychiatric-hospital-in-bengaluru/#medicalbusiness",
          name: "Sukoon Psychiatry Centre – Psychiatrist in Bengaluru",
          url: "https://www.sukoonhealth.com/psychiatric-hospital-in-bengaluru/",
          logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719917813/sukoon_logo_dark_1_9cc0d65be8.png",
          image:
            "https://www.sukoonhealth.com/static/banner-web-bg-5f4aee675bd8548a15421ad5d26abe71.webp",
          description:
            "Book an appointment with psychiatrists in Bengaluru for personalised in-patient and outpatient care for schizophrenia, bipolar disorder, psychosis, and more.",
          telephone: "+91-8448156500",
          email: "admissions@sukoonhealth.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "New BEL Road, 22, 2nd Main, Poornapura",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            postalCode: "560054",
            addressCountry: "IN",
          },
          areaServed: {
            "@type": "City",
            name: "Bengaluru",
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
              name: "Psychiatrist in Bengaluru",
              item: "https://www.sukoonhealth.com/psychiatric-hospital-in-bengaluru/",
            },
          ],
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([title, answer]) => ({"@type":"Question", name:title, acceptedAnswer:{"@type":"Answer", text:answer}})),
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query MyBengaluruHospitalQuery {
    allStrapiTeamMember(
      sort: { rank: ASC }
      filter: { locations: { elemMatch: { Slug: { eq: "sukoon-psychiatry-centre-bengaluru" } } } }
    ) {
      nodes {
        id
        title
        profile {
          url
        }
        experience
        qualification
        designation
        specialisation
        bio
        url
        book_appoinment
        multidisciplinary_team {
          Slug
        }
      }
    }
    allStrapiMultidisciplinaryTeam(sort: { strapi_id: ASC }) {
      nodes {
        Slug
        Team
      }
    }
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

