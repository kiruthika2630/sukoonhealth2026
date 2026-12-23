import {
  flattenStrapiEntity,
  flattenStrapiRelationEntries,
  getStrapiMediaUrl,
} from "./strapiDisorderZones";

const DEFAULT_STRAPI_TOKEN =
  "8eef56e86a4d863a33d547da01f057e63aefc8853419a80e50412b127dc7ff2855ab2ad757ecc60952760f2c227609694c7fbf8d97a7ea81f48d0201d63ba39a3ee7e9f52683807d9e49488e9a0051f9127ece4555e14dc46b178a195a3e59c32658546e3955df82bc1188e3769d12879e5ecdd732fa03a2ef954b2f05b94a88";

const normalizeApiUrl = (url) => {
  let normalized = (url || "https://api.sukoonhealth.com").trim().replace(/\/$/, "");
  if (normalized.endsWith("/api")) {
    normalized = normalized.slice(0, -4);
  }
  return normalized;
};

const getStrapiServerConfig = () => {
  const isBrowser = typeof window !== "undefined";
  const apiURL = normalizeApiUrl(
    isBrowser
      ? process.env.GATSBY_STRAPI_API_URL
      : process.env.STRAPI_API_URL || process.env.GATSBY_STRAPI_API_URL
  );
  const token =
    (isBrowser
      ? process.env.GATSBY_STRAPI_ACCESS_TOKEN
      : process.env.STRAPI_ACCESS_TOKEN ||
        process.env.STRAPI_TOKEN ||
        process.env.GATSBY_STRAPI_ACCESS_TOKEN) || DEFAULT_STRAPI_TOKEN;
  return { apiURL, token };
};

const strapiHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
});

const STRAPI_FETCH_TIMEOUT_MS = 30000;

const withClientFetchFlag = (path) => {
  const joiner = path.includes("?") ? "&" : "?";
  return `${path}${joiner}_clientFetch=true`;
};

const strapiFetch = async (path, { apiURL, token }) => {
  const url = `${apiURL}/api/${withClientFetchFlag(path)}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), STRAPI_FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      headers: strapiHeaders(token),
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Strapi request failed (${response.status}): ${url}`);
    }
    return response.json();
  } finally {
    clearTimeout(timeoutId);
  }
};

const normalizeRichTextField = (field, key) => {
  if (!field) return { data: { [key]: "" } };
  if (field.data && typeof field.data === "object") return field;
  if (typeof field === "string") return { data: { [key]: field } };
  const flat = flattenStrapiEntity(field);
  if (flat && typeof flat[key] === "string") {
    return { data: { [key]: flat[key] } };
  }
  return { data: { [key]: "" } };
};

const normalizeMediaField = (media, apiBaseUrl) => {
  const url = getStrapiMediaUrl(media, apiBaseUrl);
  return url ? { url } : null;
};

const normalizePillarEntries = (pillar, apiBaseUrl) => {
  const entries = Array.isArray(pillar)
    ? pillar
    : flattenStrapiRelationEntries(pillar);

  return entries.map((entry) => {
    const a = flattenStrapiEntity(entry) || entry;
    return {
      Slug: a?.Slug,
      Title: a?.Title,
      Description: normalizeRichTextField(a?.Description, "Description"),
      rank: a?.rank,
      keytakeaways: a?.keytakeaways ?? null,
      image: normalizeMediaField(a?.image, apiBaseUrl),
      mobile_image: normalizeMediaField(a?.mobile_image, apiBaseUrl),
    };
  });
};

const normalizeBlogCategory = (category) => {
  const a = flattenStrapiEntity(category);
  if (!a) return null;
  return {
    Slug: a.Slug,
    title: a.title,
    strapi_id: category?.id ?? a.id,
  };
};

const normalizeBlogEntry = (entry, apiBaseUrl) => {
  const a = flattenStrapiEntity(entry);
  if (!a) return null;

  return {
    id: String(entry?.id ?? a.id ?? ""),
    strapi_id: entry?.id ?? a.id,
    Slug: a.Slug,
    title: a.title || "",
    description: a.description || "",
    isPillar: a.isPillar ?? false,
    knowledge_centre: a.knowledge_centre ?? false,
    youtube_url: a.youtube_url ?? null,
    schema_code: a.schema_code ?? null,
    keytakeaways: a.keytakeaways ?? null,
    keytakeaways_description: normalizeRichTextField(
      a.keytakeaways_description,
      "keytakeaways_description"
    ),
    image: normalizeMediaField(a.image, apiBaseUrl),
    mobile_image: normalizeMediaField(a.mobile_image, apiBaseUrl),
    createdAt: a.createdAt || "",
    updatedAt: a.updatedAt || "",
    publishedAt: a.publishedAt || "",
    rank: a.rank,
    content: normalizeRichTextField(a.content, "content"),
    pillar: normalizePillarEntries(a.pillar, apiBaseUrl),
    blog_category: normalizeBlogCategory(a.blog_category),
  };
};

// Strapi v5 rejects populate[field]=*; use explicit field selection instead.
const BLOG_LIST_POPULATE =
  "populate[image][fields][0]=url&populate[mobile_image][fields][0]=url&populate[blog_category][fields][0]=Slug&populate[blog_category][fields][1]=title";

const BLOG_DETAIL_POPULATE = `${BLOG_LIST_POPULATE}&populate[pillar]=true`;

const normalizeBlogListEntry = (entry, apiBaseUrl) => {
  const a = flattenStrapiEntity(entry);
  if (!a) return null;

  return {
    id: String(entry?.id ?? a.id ?? ""),
    strapi_id: entry?.id ?? a.id,
    Slug: a.Slug,
    title: a.title || "",
    description: a.description || "",
    isPillar: a.isPillar ?? false,
    knowledge_centre: a.knowledge_centre ?? false,
    youtube_url: a.youtube_url ?? null,
    image: normalizeMediaField(a.image, apiBaseUrl),
    mobile_image: normalizeMediaField(a.mobile_image, apiBaseUrl),
    createdAt: a.createdAt || "",
    updatedAt: a.updatedAt || "",
    publishedAt: a.publishedAt || "",
    rank: a.rank,
    blog_category: normalizeBlogCategory(a.blog_category),
    content: { data: { content: "" } },
    pillar: [],
  };
};

const fetchBlogBySlug = async (slug) => {
  const config = getStrapiServerConfig();
  if (!slug) return null;

  const tryFetch = async (filterSlug) => {
    const encoded = encodeURIComponent(filterSlug);
    const data = await strapiFetch(
      `blogs?filters[Slug][$eq]=${encoded}&${BLOG_DETAIL_POPULATE}&pagination[pageSize]=1`,
      config
    );
    const entry = data?.data?.[0];
    return entry ? normalizeBlogEntry(entry, config.apiURL) : null;
  };

  let blog = await tryFetch(slug);
  if (!blog && slug !== slug.toLowerCase()) {
    blog = await tryFetch(slug.toLowerCase());
  }
  return blog;
};

const fetchAllBlogs = async () => {
  const config = getStrapiServerConfig();
  const data = await strapiFetch(
    `blogs?${BLOG_LIST_POPULATE}&pagination[pageSize]=1000&sort=updatedAt:desc`,
    config
  );
  const nodes = (data?.data || [])
    .map((entry) => normalizeBlogListEntry(entry, config.apiURL))
    .filter(Boolean);

  return {
    nodes,
    pageInfo: {
      pageCount: data?.meta?.pagination?.pageCount || 1,
      perPage: data?.meta?.pagination?.pageSize || nodes.length,
      totalCount: data?.meta?.pagination?.total || nodes.length,
      currentPage: data?.meta?.pagination?.page || 1,
    },
  };
};

const fetchBlogCategories = async () => {
  const config = getStrapiServerConfig();
  const data = await strapiFetch(
    "blog-categories?pagination[pageSize]=100",
    config
  );
  return (data?.data || [])
    .map((entry) => normalizeBlogCategory(entry))
    .filter(Boolean);
};

const fetchSeoForBlogPath = async (slug) => {
  const config = getStrapiServerConfig();
  const normalizedSlug = (slug || "").toLowerCase();
  const canonicalUrl = `https://www.sukoonhealth.com/blog/${normalizedSlug}/`;
  const apexCanonicalUrl = `https://sukoonhealth.com/blog/${normalizedSlug}/`;
  const staticSeo = {
    title: "Sukoon Health",
    url: canonicalUrl,
    seo: {
      metaTitle: "Sukoon Health",
      metaDescription: "Sukoon Health Blog",
      keywords: "Sukoon Health",
      metaImage: {
        url: "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp",
      },
      metaViewport: "width=device-width, initial-scale=1.0",
    },
  };

  try {
    for (const candidate of [canonicalUrl, apexCanonicalUrl]) {
      const encoded = encodeURIComponent(candidate);
      const data = await strapiFetch(
        `seos?filters[url][$eqi]=${encoded}&populate[seo][populate]=metaImage`,
        config
      );
      const entry = data?.data?.[0];
      if (!entry) continue;

      const attrs = flattenStrapiEntity(entry);
      const seoBlock = attrs?.seo || {};
      return {
        title: attrs?.title || staticSeo.title,
        url: canonicalUrl,
        seo: {
          metaTitle: seoBlock.metaTitle || staticSeo.seo.metaTitle,
          metaDescription:
            seoBlock.metaDescription || staticSeo.seo.metaDescription,
          keywords: seoBlock.keywords || staticSeo.seo.keywords,
          metaImage: {
            url:
              seoBlock.metaImage?.url ||
              seoBlock.metaImage?.data?.attributes?.url ||
              staticSeo.seo.metaImage.url,
          },
          metaViewport:
            seoBlock.metaViewport || staticSeo.seo.metaViewport,
        },
      };
    }
    return staticSeo;
  } catch (e) {
    return staticSeo;
  }
};

const fetchBlogListingSeo = async () => {
  const config = getStrapiServerConfig();
  const targets = [
    "https://www.sukoonhealth.com/blog/",
    "https://www.sukoonhealth.com/blogs/",
    "https://sukoonhealth.com/blog/",
    "https://sukoonhealth.com/blogs/",
  ];

  for (const target of targets) {
    try {
      const encoded = encodeURIComponent(target);
      const data = await strapiFetch(
        `seos?filters[url][$eqi]=${encoded}&populate[seo][populate]=metaImage`,
        config
      );
      const entry = data?.data?.[0];
      if (!entry) continue;

      const match = flattenStrapiEntity(entry);
      const seoBlock = match?.seo || {};
      return {
        title: match?.title || "Blog",
        url: "https://www.sukoonhealth.com/blog/",
        seo: {
          metaTitle: seoBlock.metaTitle || "Sukoon Health",
          metaDescription: seoBlock.metaDescription || "Sukoon Health",
          keywords: seoBlock.keywords || "Sukoon Health",
          metaImage: {
            url:
              getStrapiMediaUrl(seoBlock.metaImage, config.apiURL) ||
              "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp",
          },
          metaViewport: seoBlock.metaViewport || "width=device-width, initial-scale=1.0",
        },
      };
    } catch {
      /* try next canonical URL */
    }
  }

  return null;
};

export {
  fetchAllBlogs,
  fetchBlogBySlug,
  fetchBlogCategories,
  fetchBlogListingSeo,
  fetchSeoForBlogPath,
  getStrapiServerConfig,
};
