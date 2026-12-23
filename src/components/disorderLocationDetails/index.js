// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect } from "react";
import MainLayout from "../../layouts";
import { DisorderComp } from "../../newDesignComponents/disorderMainLayout";
import { Seo } from "../../components/SEO";
import { graphql } from "gatsby";
import { useLocation } from "@reach/router";
import { normalizeKnowledgeHubBlogs } from "../../utils/strapiDisorderZones";

// API configuration — production Strapi (Render fallback is suspended)
const STRAPI_API_URL =
  process.env.GATSBY_STRAPI_API_URL || "https://api.sukoonhealth.com";

function buildDisorderRecordFromLocation(attrs) {
  const disorderRel = attrs?.disorder;
  const disorderAttrs =
    disorderRel?.data?.attributes ||
    disorderRel?.attributes ||
    disorderRel ||
    null;

  const finalLearnMoreLabel =
    attrs?.learnMoreLabel ?? disorderAttrs?.learnMoreLabel;
  const finalLearnMoreUrl = attrs?.learnMoreUrl ?? disorderAttrs?.learnMoreUrl;

  if (!(finalLearnMoreUrl ?? finalLearnMoreLabel) && !disorderAttrs) {
    return null;
  }

  return {
    ...(disorderAttrs || {}),
    ...(finalLearnMoreLabel ? { learnMoreLabel: finalLearnMoreLabel } : {}),
    ...(finalLearnMoreUrl ? { learnMoreUrl: finalLearnMoreUrl } : {}),
  };
}

export default function DisorderLocationDetailComponent({ pageContext }) {
  const {
    slug,
    disorderSlug: contextDisorderSlug,
    ssgDisorderData = null,
    ssgDisorderRecord = null,
    ssgMapEmbedUrl = null,
    ssgKnowledgeHubTitle = "Knowledge Hub",
    ssgLocationAttrs = null,
  } = pageContext || {};

  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);
  const parentDisorderSlug =
    contextDisorderSlug ||
    (segments[0] === "disorders" && segments.length >= 2 ? segments[1] : "");
  const locationSlugFromPath =
    segments[0] === "disorders" && segments.length >= 3 ? segments[2] : null;
  const currentSlug =
    slug || locationSlugFromPath || segments[segments.length - 1] || "";

  const hasSsgBootstrap = Boolean(
    ssgDisorderData && Array.isArray(ssgDisorderData) && ssgDisorderData.length
  );

  const [disorderData, setDisorderData] = useState(ssgDisorderData);
  const [disorderRecord, setDisorderRecord] = useState(ssgDisorderRecord);
  const [mapEmbedUrl, setMapEmbedUrl] = useState(ssgMapEmbedUrl);
  const [knowledgeHubTitle, setKnowledgeHubTitle] = useState(
    ssgKnowledgeHubTitle || "Knowledge Hub"
  );
  const [knowledgeHubBlogs, setKnowledgeHubBlogs] = useState(() =>
    ssgLocationAttrs
      ? normalizeKnowledgeHubBlogs(ssgLocationAttrs, STRAPI_API_URL)
      : []
  );
  // Only block on Loading when build-time content was unavailable.
  const [loading, setLoading] = useState(!hasSsgBootstrap);

  useEffect(() => {
    const fetchDisorderData = async () => {
      try {
        if (!currentSlug) {
          setLoading(false);
          return;
        }

        const query = new URLSearchParams({ view: "location", slug: currentSlug });
        if (parentDisorderSlug) query.set("parent", parentDisorderSlug);
        const response = await fetch(`/api/disorder-content?${query}`);

        if (response.ok) {
          const res = await response.json();
          if (res?.data?.length > 0) {
            const record = res.data[0];
            const attrs = record?.attributes || record;
            const dynamicZones =
              attrs?.DisorderDynamicZones || record?.DisorderDynamicZones;
            setDisorderData(dynamicZones);
            setMapEmbedUrl(
              attrs?.mapEmbedUrl ||
                attrs?.map_embed_url ||
                attrs?.mapUrl ||
                null
            );
            setKnowledgeHubTitle(attrs?.knowledgeHubTitle || "Knowledge Hub");
            setKnowledgeHubBlogs(
              normalizeKnowledgeHubBlogs(attrs, STRAPI_API_URL)
            );
            setDisorderRecord(buildDisorderRecordFromLocation(attrs));
          } else if (!hasSsgBootstrap) {
            setKnowledgeHubTitle("Knowledge Hub");
            setKnowledgeHubBlogs([]);
          }
        } else if (!hasSsgBootstrap) {
          setKnowledgeHubTitle("Knowledge Hub");
          setKnowledgeHubBlogs([]);
        }
      } catch (error) {
        console.error("Error fetching disorder location data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDisorderData();
  }, [currentSlug, parentDisorderSlug, hasSsgBootstrap]);

  return (
    <MainLayout>
      <DisorderComp
        params={{ disorder: parentDisorderSlug }}
        disorderData={disorderData}
        disorderRecord={disorderRecord}
        slug={parentDisorderSlug}
        loading={loading}
        hideLocations={true}
        locationPageSlug={currentSlug}
        locationMapEmbedUrl={mapEmbedUrl}
        knowledgeHubTitle={knowledgeHubTitle}
        knowledgeHubBlogs={knowledgeHubBlogs}
      />
    </MainLayout>
  );
}

export const Head = (props) => {
  const { pageContext } = props;
  const schema_code = pageContext?.schema_code;
  const lcpImageUrl = pageContext?.ssgLcpImageUrl;
  // Gatsby passes `location` into `Head` at build/SSR time, so we can derive the slug
  // without calling router hooks (which can be unreliable during SSR).
  const pathSegs = props.location?.pathname?.split("/").filter(Boolean) || [];
  const locationSlug =
    pageContext?.slug ||
    (pathSegs[0] === "disorders" && pathSegs.length >= 3
      ? pathSegs[2]
      : pathSegs[pathSegs.length - 1] || "");
  const disorderSlugForUrl =
    pageContext?.disorderSlug ||
    (pathSegs[0] === "disorders" && pathSegs.length >= 2 ? pathSegs[1] : "");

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
  const canonicalUrl = `https://www.sukoonhealth.com/disorders/${disorderSlugForUrl}/${locationSlug}/`;
  const legacyFlatUrl = `https://www.sukoonhealth.com/disorder-location/${locationSlug}/`;
  const canonicalUrlNormalized = normalizeSeoUrl(canonicalUrl);

  let seoData =
    props.data?.allStrapiSeo?.nodes?.filter((item) => {
      const u = normalizeSeoUrl(item.url);
      return u === canonicalUrlNormalized || u === normalizeSeoUrl(legacyFlatUrl);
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
        siteUrl={
          pageSeo?.url ||
          querySeo?.url ||
          `https://www.sukoonhealth.com/disorders/${disorderSlugForUrl}/${locationSlug}/`
        }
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

export const pageQuery = graphql`
  query DisorderLocationSeoQuery {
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
