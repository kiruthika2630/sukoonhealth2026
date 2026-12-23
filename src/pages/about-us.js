// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";

import OtherLayout from "../layouts/otherLayout";
import AboutUsComponent from "../components/aboutUS";
import { Seo } from "../components/SEO";
import { seoUrlsMatch } from "../utils/siteUrl";
import { AboutUsArray } from "../newDesignComponents/arrayNewData/faqArrayData";

function Aboutus({ data }) {
  return (
    <OtherLayout inlineCentres>
      <AboutUsComponent
        faqs={AboutUsArray}
        news={data.news.nodes}
        posts={data.posts.nodes}
        videos={data.videos.nodes}
      />
    </OtherLayout>
  );
}

export default Aboutus;

export const Head = (props) => {
  let seoData = props.data.allStrapiSeo.nodes.filter((item) =>
    seoUrlsMatch(item.url, "https://www.sukoonhealth.com/about-us/"),
  );
  let pageSeo = seoData.length ? seoData[0] : {};
  return (
    <>
      <Seo
        title={pageSeo?.title || "About us"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={pageSeo?.url || "https://www.sukoonhealth.com/about-us/"}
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
          url: "https://www.sukoonhealth.com/about-us/",
          logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719918662/sukoon_logo_dark_1_56eea986e7.png",
          description:
            "Experience Sukoon Health, India's care-focused mental health hospital chain, offering excellence in psychiatry, psychology & de-addiction.",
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
          foundingDate: "2019",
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
  query MyAboutUsQuery {
    news: allStrapiPost(
      filter: { Slug: { in: ["post-8", "post-11", "media-article"] } }
    ) {
      nodes {
        Slug
        title
        url
        image {
          url
        }
      }
    }
    posts: allStrapiBlog(
      sort: { strapi_id: DESC }
      filter: {
        Slug: {
          in: [
            "how-to-stop-gambling-india"
            "porn-addiction-treatment-india"
            "alcohol-dependence-syndrome-in-india"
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
    videos: allStrapiBlog(
      filter: {
        Slug: {
          in: [
            "alcohol-abuse"
            "body-dysmorphic-disorder"
            "persistent-depressive-disorder"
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
