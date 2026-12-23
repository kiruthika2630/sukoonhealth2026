import React from "react";
import { graphql } from "gatsby";
import { Seo } from "../components/SEO";
import { seoUrlsMatch } from "../utils/siteUrl";
import IndexPage from "../components/homeV22";
import hero from "../images/header/banner-bg.webp";

export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter((item) =>
    seoUrlsMatch(item.url, "https://www.sukoonhealth.com"),
  );
  let pageSeo = seoData.length ? seoData[0] : {};
  return (
    <>
      <link rel="preload" href={hero} as="image" />
      <Seo
        title={pageSeo?.title || "Sukoon Health"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={pageSeo?.url || "https://www.sukoonhealth.com"}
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
          "@type": "MedicalOrganization",
          name: "Sukoon Health",
          legalName: "SUKOON HEALTHCARE SERVICES PRIVATE LIMITED",
          url: "https://www.sukoonhealth.com/",
          logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719917813/sukoon_logo_dark_1_9cc0d65be8.png",
          description:
            "Sukoon Health is a compassionate mental health hospital chain in India, offering residential and outpatient psychiatry, psychology, and de-addiction services.",
          telephone: ["+91-8448156500", "+91-1244265238"],
          email: "admissions@sukoonhealth.com",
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
            "https://www.linkedin.com/company/sukoon-health/",
          ],
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+91-8448156500",
              contactType: "customer service",
              areaServed: "IN",
              availableLanguage: ["English", "Hindi"],
            },
          ],
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Sukoon Health",
          url: "https://www.sukoonhealth.com/",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://www.sukoonhealth.com/?s={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query MyIndexQuery {
    allStrapiTeamMember(sort: { rank: ASC }) {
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
    allStrapiBlog(
      filter: {
        Slug: {
          in: [
            "weed-addiction"
            "13-astonishing-psychological-facts-about-human-behaviour"
            "landscape-of-deaddiction-therapies-in-india"
            "ketamine-therapy"
            "time-management-skills-for-indians"
          ]
        }
      }
    ) {
      nodes {
        Slug
        title
        image {
          url
        }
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
export default IndexPage;
