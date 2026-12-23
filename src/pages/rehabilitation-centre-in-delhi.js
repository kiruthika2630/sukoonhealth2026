// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";
import { Header, Footer } from "../components/homeV22/Navigation";
import "../components/homeV22/grid.css";
import "../components/homeV22/system.css";
import "../components/homeV22/home.scss";
import ChattarpurPageComponent from "../newDesignComponents/chattarpurLocation";
import { faqs } from "../newDesignComponents/chattarpurLocation/content";
import { Seo } from "../components/SEO";
import { seoUrlsMatch } from "../utils/siteUrl";

const ChattarpurPage = ({ data }) => {
  return (
    <>
      <div className="sk-home site-header"><Header /></div>
      <ChattarpurPageComponent
        members={data.allStrapiTeamMember.nodes}
        groups={data.allStrapiMultidisciplinaryTeam.nodes}
      />
    <div className="sk-home site-end"><Footer /></div>
    </>
  );
};

export default ChattarpurPage;

export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter(
    (item) =>
      seoUrlsMatch(item.url, "https://www.sukoonhealth.com/rehabilitation-centre-in-delhi/")
  );
  let pageSeo = seoData.length ? seoData[0] : {};

  return (
    <>
      <Seo
        title={pageSeo?.title || "Rehabilitation Center in Delhi"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={
          pageSeo?.url ||
          "https://www.sukoonhealth.com/rehabilitation-centre-in-delhi/"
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
          "@type": "MedicalBusiness",
          "@id":
            "https://www.sukoonhealth.com/rehabilitation-centre-in-delhi/#medicalbusiness",
          name: "Sukoon Recovery Centre – Rehabilitation & De‑addiction Centre in Delhi",
          url: "https://www.sukoonhealth.com/rehabilitation-centre-in-delhi/",
          logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719917813/sukoon_logo_dark_1_9cc0d65be8.png",
          image:
            "https://www.sukoonhealth.com/static/chattarpur-bg-504edecc4a0f36c4ca2432f437d1728b.webp",
          description:
            "Receive expert, personalised care for alcohol, drugs & habit addiction at Sukoon's state-of-the-art Rehabilitation Centre in Delhi",
          telephone: "+91‑8448156500",
          email: "admissions@sukoonhealth.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "32‑B, DLF Chhattarpur Farms",
            addressLocality: "New Delhi",
            addressRegion: "Delhi",
            postalCode: "110068",
            addressCountry: "IN",
          },
          areaServed: {
            "@type": "City",
            name: "New Delhi",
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
              name: "Rehabilitation Centre in Delhi",
              item: "https://www.sukoonhealth.com/rehabilitation-centre-in-delhi/",
            },
          ],
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query MyRehabInDelhiQuery {
    allStrapiTeamMember(
      sort: { rank: ASC }
      filter: { locations: { elemMatch: { Slug: { eq: "sukoon-recovery-centre-chhatarpur" } } } }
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
