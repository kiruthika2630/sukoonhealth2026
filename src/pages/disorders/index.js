import React from "react";
import { graphql } from "gatsby";
import MainLayout from "../../layouts";
import { Seo } from "../../components/SEO";
import { seoUrlsMatch } from "../../utils/siteUrl";
import { CONDITIONS_SEO } from "../../data/conditionsMasterPageContent";
import DisordersLanding from "../../components/disordersLanding";

export default function ConditionsLandingPage({ data }) {
  return (
    <MainLayout inlineCentres>
      <DisordersLanding videos={data.allStrapiBlog.nodes} />
    </MainLayout>
  );
}

export const Head = (props) => {
  const seoNodes = props.data?.allStrapiSeo?.nodes || [];
  const pageSeo =
    seoNodes.find(
      (item) =>
        seoUrlsMatch(item.url, "https://www.sukoonhealth.com/disorders/") ||
        seoUrlsMatch(item.url, "https://www.sukoonhealth.com/conditions/")
    ) || {};

  return (
    <Seo
      title={pageSeo?.title || CONDITIONS_SEO.metaTitle}
      description={
        pageSeo?.seo?.metaDescription || CONDITIONS_SEO.metaDescription
      }
      siteUrl={pageSeo?.url || "https://www.sukoonhealth.com/disorders/"}
      image={
        pageSeo?.seo?.metaImage?.url ||
        "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp"
      }
      keywords={pageSeo?.seo?.keywords || CONDITIONS_SEO.keywords}
      seoTitle={pageSeo?.seo?.metaTitle || CONDITIONS_SEO.metaTitle}
    />
  );
};

export const query = graphql`
  query DisordersLandingQuery {
    allStrapiBlog(
      filter: { knowledge_centre: { eq: true } }
      sort: { updatedAt: DESC }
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

