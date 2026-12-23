import React, { useState, useEffect } from "react";
import MainLayout from "../../layouts";
import { DisorderComp } from "../../newDesignComponents/disorderMainLayout";
import { Seo } from "../../components/SEO";
import {
  flattenStrapiRelationEntries,
  normalizeKnowledgeHubBlogs,
} from "../../utils/strapiDisorderZones";
import { graphql } from "gatsby";

// API configuration
const STRAPI_API_URL = process.env.GATSBY_STRAPI_API_URL || "https://api.sukoonhealth.com";

// This is our dynamic treatment page component
const DisorderPage = ({ params, pageContext }) => {
  // pageContext contains data passed from gatsby-node.js createPage
  const {
    slug,
    ssgDisorderData = null,
    ssgDisorderLocations = [],
    ssgDisorderRecord = null,
  } = pageContext || {};

  const hasSsgBootstrap = Boolean(
    ssgDisorderData && Array.isArray(ssgDisorderData) && ssgDisorderData.length
  );

  const [disorderData, setDisorderData] = useState(ssgDisorderData);
  const [disorderLocations, setDisorderLocations] = useState(
    ssgDisorderLocations || []
  );
  const [disorderRecord, setDisorderRecord] = useState(ssgDisorderRecord);
  const [knowledgeHubTitle, setKnowledgeHubTitle] = useState(
    ssgDisorderRecord?.knowledgeHubTitle || "Knowledge Hub"
  );
  const [knowledgeHubBlogs, setKnowledgeHubBlogs] = useState(() =>
    ssgDisorderRecord
      ? normalizeKnowledgeHubBlogs(ssgDisorderRecord, STRAPI_API_URL)
      : []
  );
  // Only block on Loading when build-time content was unavailable.
  const [loading, setLoading] = useState(!hasSsgBootstrap);

  useEffect(() => {
    const fetchDisorderData = async () => {
      try {
        const currentSlug = slug || params?.disorder;
        if (!currentSlug) {
          setLoading(false);
          return;
        }

        const query = new URLSearchParams({ view: "disorder", slug: currentSlug });
        const response = await fetch(`/api/disorder-content?${query}`);

        if (response.ok) {
          const data = await response.json();
          if (data?.data?.length > 0) {
            const record = data.data[0];
            const attrs = record?.attributes || record;
            const dynamicZones =
              attrs?.DisorderDynamicZones || record?.DisorderDynamicZones;
            const locations = flattenStrapiRelationEntries(
              attrs?.disorder_locations || record?.disorder_locations,
            );
            setDisorderData(dynamicZones);
            setDisorderLocations(locations);
            setDisorderRecord(attrs);
            setKnowledgeHubTitle(attrs?.knowledgeHubTitle || "Knowledge Hub");
            setKnowledgeHubBlogs(
              normalizeKnowledgeHubBlogs(attrs, STRAPI_API_URL)
            );
          } else if (!hasSsgBootstrap) {
            setKnowledgeHubTitle("Knowledge Hub");
            setKnowledgeHubBlogs([]);
          }
        }
      } catch (error) {
        console.error("Error fetching disorder data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDisorderData();
  }, [slug, params?.disorder, hasSsgBootstrap]);

  return (
    <>
      <MainLayout inlineCentres={!loading && Array.isArray(disorderData)}>
        <DisorderComp
          params={params}
          disorderData={disorderData}
          disorderLocations={disorderLocations}
          disorderRecord={disorderRecord}
          slug={slug}
          loading={loading}
          knowledgeHubTitle={knowledgeHubTitle}
          knowledgeHubBlogs={knowledgeHubBlogs}
        />
      </MainLayout>
    </>
  );
};

export default DisorderPage;

export const Head = (props) => {
  const { pageContext } = props;
  const schema_code = pageContext?.schema_code;
  const disorderSlug =
    pageContext?.slug ||
    props.location?.pathname?.split("/").filter(Boolean)[1];
  const lcpImageUrl = pageContext?.ssgLcpImageUrl;

  // Use SEO from pageContext if available (from gatsby-node.js)
  const pageSeo = pageContext?.seo || {};

  const defaultSeo = {
    title: "Sukoon Health",
    metaDescription: "Sukoon Health - Mental Health Services",
    keywords: "Sukoon Health, Mental Health",
  };

  // Try to get SEO from GraphQL query if pageContext doesn't have it
  const normalizeSeoUrl = (value) =>
    (value || "")
      .toString()
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\/(www\.)?sukoonhealth\.com/i, "https://www.sukoonhealth.com")
      .replace(/\/+$/, "");
  const canonicalDisorderUrl = `https://www.sukoonhealth.com/disorders/${disorderSlug}/`;
  let seoData =
    props.data?.allStrapiSeo?.nodes?.filter((item) => {
      const u = normalizeSeoUrl(item.url);
      return (
        u === normalizeSeoUrl(canonicalDisorderUrl) ||
        u ===
          normalizeSeoUrl(
            `https://www.sukoonhealth.com/disorder/${disorderSlug}/`
          )
      );
    }) || [];
  let querySeo = seoData.length ? seoData[0] : null;

  return (
    <>
      {lcpImageUrl ? (
        <link
          rel="preload"
          as="image"
          href={lcpImageUrl}
          fetchpriority="high"
        />
      ) : null}
      <Seo
        title={pageSeo?.title || querySeo?.title || defaultSeo.title}
        description={
          pageSeo?.seo?.metaDescription || querySeo?.seo?.metaDescription || defaultSeo.metaDescription
        }
        siteUrl={canonicalDisorderUrl}
        image={
          pageSeo?.seo?.metaImage?.url || querySeo?.seo?.metaImage?.url ||
          "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp"
        }
        keywords={pageSeo?.seo?.keywords || querySeo?.seo?.keywords || defaultSeo.keywords}
        seoTitle={pageSeo?.seo?.metaTitle || querySeo?.seo?.metaTitle || defaultSeo.title}
      />
      {schema_code && (
        <div dangerouslySetInnerHTML={{ __html: schema_code }} />
      )}
    </>
  );
};

export const query = graphql`
  query AlcoholAddictionQuery {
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
