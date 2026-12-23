/**
 * Build-time Strapi fetch for disorder pages.
 * Embeds content in pageContext so the first HTML paint includes the hero (LCP)
 * instead of a client-only "Loading..." gate.
 */

function getStrapiConfig() {
  // Prefer the public production API (matches client disorder pages).
  // Fall back to the legacy Render URL used by gatsby-source-strapi locally.
  const apiURL = (
    process.env.STRAPI_API_URL ||
    process.env.GATSBY_STRAPI_API_URL ||
    "https://api.sukoonhealth.com"
  ).replace(/\/$/, "");

  const accessToken = process.env.STRAPI_ACCESS_TOKEN || process.env.STRAPI_TOKEN;

  return { apiURL, accessToken };
}

/** Strapi v5 rejects `populate=deep`; use explicit dynamic-zone populates. */
const DISORDER_ZONE_COMPONENTS = [
  "disorder.disorder-banner",
  "disorder.symptoms",
  "disorder.disorder-conditions",
  "disorder.disorder-videos",
  "disorder.disorder-static-content",
  "disorder.disorder-steps",
  "disorder.disorder-support",
  "disorder.disorder-amenities",
  "disorder.disorder-unique",
  "disorder.disorder-contact",
  "disorder.disorder-testimonial",
  "disorder.disorder-faqs",
  "disorder.disorder-experts",
];

function appendZonePopulates(params) {
  for (const component of DISORDER_ZONE_COMPONENTS) {
    params.set(
      `populate[DisorderDynamicZones][on][${component}][populate]`,
      "*"
    );
  }
}

function buildDisorderPopulateParams(slug) {
  const params = new URLSearchParams();
  params.set("filters[slug][$eq]", slug);
  params.set("populate[disorder_locations][populate]", "*");
  params.set("populate[knowledge_hub_blogs][populate][blogs][populate]", "*");
  appendZonePopulates(params);
  return params;
}

function buildDisorderLocationPopulateParams(locationSlug, parentDisorderSlug) {
  const params = new URLSearchParams();
  params.set("filters[slug][$eq]", locationSlug);
  if (parentDisorderSlug) {
    params.set("filters[disorder][slug][$eq]", parentDisorderSlug);
  }
  params.set("populate[disorder][populate]", "*");
  params.set("populate[knowledge_hub_blogs][populate][blogs][populate]", "*");
  appendZonePopulates(params);
  return params;
}

function flattenRelation(relation) {
  if (!relation) return [];
  const list = Array.isArray(relation)
    ? relation
    : Array.isArray(relation.data)
      ? relation.data
      : relation.data
        ? [relation.data]
        : [];
  return list
    .map((entry) => {
      if (!entry) return null;
      if (entry.attributes && typeof entry.attributes === "object") {
        return { ...entry.attributes, id: entry.id ?? entry.attributes.id };
      }
      return { ...entry };
    })
    .filter(Boolean);
}

function mediaUrl(media, apiURL) {
  if (!media) return null;
  if (typeof media === "string") {
    const raw = media.trim();
    if (!raw) return null;
    if (/^https?:\/\//i.test(raw)) return raw;
    return `${apiURL}${raw.startsWith("/") ? raw : `/${raw}`}`;
  }
  const nested =
    media.url ||
    media.attributes?.url ||
    media.data?.attributes?.url ||
    media.data?.url ||
    null;
  return mediaUrl(nested, apiURL);
}

function extractLcpImageUrl(zones, apiURL) {
  if (!Array.isArray(zones)) return null;
  const banner = zones.find(
    (zone) => zone?.__component === "disorder.disorder-banner"
  );
  if (!banner) return null;
  // Mobile PSI LCP is the responsive <img>; fall back to desktop.
  const raw =
    mediaUrl(banner.imageMobile, apiURL) ||
    mediaUrl(banner.imageDesktop, apiURL) ||
    null;
  if (!raw) return null;
  if (raw.includes("res.cloudinary.com") && raw.includes("/upload/")) {
    if (/\/upload\/[^/]*f_auto/.test(raw)) return raw;
    return raw.replace(
      "/upload/",
      "/upload/f_auto,q_auto:eco,w_750,c_limit/"
    );
  }
  return raw;
}

/**
 * Shrink experts.team_members to slug-only entries before baking into page-data.
 * Full team payloads are large and unused beyond Slug filtering.
 */
function slimDisorderPayload(attrs) {
  if (!attrs || typeof attrs !== "object") return attrs;
  const zones = attrs.DisorderDynamicZones;
  if (!Array.isArray(zones)) return attrs;

  const slimZones = zones.map((zone) => {
    if (zone?.__component !== "disorder.disorder-experts") return zone;
    const members = zone.team_members;
    if (!Array.isArray(members)) return zone;
    return {
      ...zone,
      team_members: members.map((member) => {
        const slug = member?.Slug ?? member?.attributes?.Slug ?? member?.slug;
        return slug ? { Slug: slug } : member;
      }),
    };
  });

  return { ...attrs, DisorderDynamicZones: slimZones };
}

/**
 * @param {string} slug
 * @param {{ warn?: Function }} [reporter]
 * @returns {Promise<null | {
 *   disorderData: unknown,
 *   disorderLocations: unknown[],
 *   disorderRecord: object,
 *   lcpImageUrl: string | null,
 * }>}
 */
async function fetchDisorderSsgPayload(slug, reporter) {
  if (!slug) return null;
  const { apiURL, accessToken } = getStrapiConfig();

  const url = `${apiURL}/api/disorders?${buildDisorderPopulateParams(slug)}`;

  try {
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!response.ok) {
      reporter?.warn?.(
        `[disorder-ssg] ${slug} fetch failed: HTTP ${response.status}`
      );
      return null;
    }
    const json = await response.json();
    const record = json?.data?.[0];
    if (!record) {
      reporter?.warn?.(`[disorder-ssg] No Strapi record for slug ${slug}`);
      return null;
    }

    const attrs = slimDisorderPayload(record.attributes || record);
    const disorderData =
      attrs?.DisorderDynamicZones || record?.DisorderDynamicZones || null;
    const disorderLocations = flattenRelation(
      attrs?.disorder_locations || record?.disorder_locations
    );

    return {
      disorderData,
      disorderLocations,
      disorderRecord: attrs,
      lcpImageUrl: extractLcpImageUrl(disorderData, apiURL),
    };
  } catch (error) {
    reporter?.warn?.(
      `[disorder-ssg] ${slug} fetch error: ${error?.message || error}`
    );
    return null;
  }
}

/**
 * @param {string} locationSlug
 * @param {string} parentDisorderSlug
 * @param {{ warn?: Function }} [reporter]
 */
async function fetchDisorderLocationSsgPayload(
  locationSlug,
  parentDisorderSlug,
  reporter
) {
  if (!locationSlug) return null;
  const { apiURL, accessToken } = getStrapiConfig();
  const key = parentDisorderSlug
    ? `${parentDisorderSlug}/${locationSlug}`
    : locationSlug;

  const url = `${apiURL}/api/disorder-locations?${buildDisorderLocationPopulateParams(
    locationSlug,
    parentDisorderSlug
  )}`;

  try {
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!response.ok) {
      reporter?.warn?.(
        `[disorder-location-ssg] ${key} fetch failed: HTTP ${response.status}`
      );
      return null;
    }
    const json = await response.json();
    const record = json?.data?.[0];
    if (!record) {
      reporter?.warn?.(
        `[disorder-location-ssg] No Strapi record for ${key}`
      );
      return null;
    }

    const attrs = slimDisorderPayload(record.attributes || record);
    const disorderData =
      attrs?.DisorderDynamicZones || record?.DisorderDynamicZones || null;

    const disorderRel = attrs?.disorder;
    const disorderAttrs =
      disorderRel?.data?.attributes ||
      disorderRel?.attributes ||
      disorderRel ||
      null;

    const locationLearnMoreLabel = attrs?.learnMoreLabel;
    const locationLearnMoreUrl = attrs?.learnMoreUrl;
    const finalLearnMoreLabel =
      locationLearnMoreLabel ?? disorderAttrs?.learnMoreLabel;
    const finalLearnMoreUrl =
      locationLearnMoreUrl ?? disorderAttrs?.learnMoreUrl;

    const disorderRecord = {
      ...(disorderAttrs || {}),
      ...(finalLearnMoreLabel ? { learnMoreLabel: finalLearnMoreLabel } : {}),
      ...(finalLearnMoreUrl ? { learnMoreUrl: finalLearnMoreUrl } : {}),
    };

    return {
      disorderData,
      disorderRecord,
      locationAttrs: attrs,
      mapEmbedUrl:
        attrs?.mapEmbedUrl ||
        attrs?.map_embed_url ||
        attrs?.mapUrl ||
        null,
      knowledgeHubTitle: attrs?.knowledgeHubTitle || "Knowledge Hub",
      lcpImageUrl: extractLcpImageUrl(disorderData, apiURL),
    };
  } catch (error) {
    reporter?.warn?.(
      `[disorder-location-ssg] ${key} fetch error: ${error?.message || error}`
    );
    return null;
  }
}

module.exports = {
  fetchDisorderSsgPayload,
  fetchDisorderLocationSsgPayload,
  getStrapiConfig,
  buildDisorderPopulateParams,
  buildDisorderLocationPopulateParams,
};