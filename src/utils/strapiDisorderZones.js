/**
 * Shared helpers for Strapi disorder dynamic zones (v4/v5 response shapes).
 */

/** Origin used to turn relative Strapi upload paths (/uploads/...) into absolute URLs for the browser. */
export const getStrapiUploadOrigin = (apiUrl) => {
  if (!apiUrl || typeof apiUrl !== "string") return "";
  try {
    const u = apiUrl.trim();
    const withProto = u.startsWith("http") ? u : `https://${u}`;
    const parsed = new URL(withProto);
    return parsed.origin;
  } catch {
    return "";
  }
};

const firstNestedFormatUrl = (media) => {
  const formats = media?.formats;
  if (!formats || typeof formats !== "object") return null;
  for (const key of ["large", "medium", "small", "thumbnail"]) {
    const u = formats[key]?.url;
    if (typeof u === "string" && u.trim()) return u.trim();
  }
  return null;
};

/** Strapi v4 flat media or v5 nested { data: { attributes: { url } } }; returns path or full URL string. */
export const getStrapiMediaPathOrUrl = (media) => {
  if (!media) return null;
  if (typeof media === "string") return media.trim() || null;
  if (typeof media.url === "string" && media.url.trim()) return media.url.trim();
  const fromFormats = firstNestedFormatUrl(media);
  if (fromFormats) return fromFormats;
  if (typeof media.attributes?.url === "string" && media.attributes.url.trim()) {
    return media.attributes.url.trim();
  }
  const d = media.data;
  if (!d) return null;
  const node = Array.isArray(d) ? d[0] : d;
  const nested = node?.attributes || node;
  const nestedUrl =
    (typeof nested?.url === "string" && nested.url.trim()) ||
    firstNestedFormatUrl(nested) ||
    null;
  if (nestedUrl) return nestedUrl;
  return typeof node?.url === "string" && node.url.trim() ? node.url.trim() : null;
};

/**
 * When Strapi was configured with a private/server URL, REST may return absolute
 * upload URLs whose host the browser cannot reach. Rebase those to the public
 * API origin (same host used for GATSBY_STRAPI_API_URL).
 */
const rebaseMismatchedUploadsHost = (absoluteUrl, apiBaseUrl) => {
  let publicOrigin = "";
  try {
    publicOrigin = getStrapiUploadOrigin(apiBaseUrl);
  } catch {
    return absoluteUrl;
  }
  if (!publicOrigin) return absoluteUrl;
  let publicHostname = "";
  try {
    publicHostname = new URL(publicOrigin).hostname.toLowerCase();
  } catch {
    return absoluteUrl;
  }
  try {
    const u = new URL(absoluteUrl);
    const path = (u.pathname || "") + (u.search || "");
    const isUploadLike =
      path.includes("/uploads/") ||
      path.startsWith("/upload/") ||
      path.includes("/upload/files/");
    if (
      isUploadLike &&
      u.hostname.toLowerCase() !== publicHostname
    ) {
      return `${publicOrigin}${path.startsWith("/") ? path : `/${path}`}`;
    }
  } catch {
    /* ignore */
  }
  return absoluteUrl;
};

/**
 * Absolute URL for display (img src, background). Relative /uploads/... is prefixed with API origin.
 */
export const resolveStrapiMediaUrl = (pathOrUrl, apiBaseUrl) => {
  const raw = pathOrUrl;
  if (!raw || typeof raw !== "string") return null;
  if (/^https?:\/\//i.test(raw)) {
    return rebaseMismatchedUploadsHost(raw.trim(), apiBaseUrl);
  }
  const origin = getStrapiUploadOrigin(apiBaseUrl);
  const path = raw.startsWith("/") ? raw : `/${raw}`;
  return origin ? `${origin}${path}` : raw;
};

export const getStrapiMediaUrl = (media, apiBaseUrl) => {
  const pathOrUrl = getStrapiMediaPathOrUrl(media);
  return resolveStrapiMediaUrl(pathOrUrl, apiBaseUrl);
};

/** Repeatable components sometimes use { id, attributes: { ... } } in REST. */
export const unwrapStrapiComponent = (item) => {
  if (!item) return null;
  if (item.attributes) return { ...item.attributes, id: item.id };
  return item;
};

export const getZoneByComponent = (zones, componentType) => {
  if (!zones || !Array.isArray(zones)) return null;
  return zones.find((zone) => zone.__component === componentType);
};

export const getZonesByComponent = (zones, componentType) => {
  if (!zones || !Array.isArray(zones)) return [];
  return zones.filter((zone) => zone.__component === componentType);
};

export const getYoutubeEmbedUrl = (url) => {
  if (!url || typeof url !== "string") return "";
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "");
      return id
        ? `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`
        : "";
    }
    if (parsed.hostname.includes("youtube.com")) {
      const id = parsed.searchParams.get("v");
      return id
        ? `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`
        : "";
    }
    if (parsed.pathname.includes("/embed/")) return url;
  } catch (e) {
    return "";
  }
  return "";
};

/** Strapi v4/v5 relation: array, or { data: [...] }, or single { data: { attributes } }. */
export const normalizeStrapiRelationEntries = (relation) => {
  if (!relation) return [];
  if (Array.isArray(relation)) return relation;
  if (Array.isArray(relation.data)) return relation.data;
  if (relation.data) return [relation.data];
  return [];
};

/** Flatten one Strapi entity ({ id, attributes }) or legacy flat record. */
export const flattenStrapiEntity = (entry) => {
  if (!entry) return null;
  if (entry.attributes && typeof entry.attributes === "object") {
    return { ...entry.attributes, id: entry.id ?? entry.attributes.id };
  }
  return { ...entry };
};

export const flattenStrapiRelationEntries = (relation) =>
  normalizeStrapiRelationEntries(relation)
    .map(flattenStrapiEntity)
    .filter(Boolean);

/** e.g. /disorders/alcohol-deaddiction-india/ or legacy /disorder/... -> disorder slug (first segment) */
export const extractDisorderSlugFromPath = (path) => {
  if (!path || typeof path !== "string") return "";
  let m = path.match(/\/disorders\/([^/?#]+)/i);
  if (m) return m[1].replace(/\/$/, "");
  m = path.match(/\/disorder\/([^/?#]+)/i);
  return m ? m[1].replace(/\/$/, "") : "";
};

/**
 * Slugs to try for /disorders/ parent page (first match wins). Set GATSBY_CONDITIONS_PAGE_DISORDER_SLUG to your Strapi Disorder slug.
 */
export const getConditionsParentSlugCandidates = () => {
  const env = process.env.GATSBY_CONDITIONS_PAGE_DISORDER_SLUG;
  const defaults = ["conditions", "conditions-parent"];
  const list = env ? [env, ...defaults.filter((d) => d !== env)] : defaults;
  return [...new Set(list)];
};

/**
 * Disorder Location → manyToMany blog categories; expands each category's blogs (Strapi v4/v5 REST shapes).
 * @returns {Array<{ title: string, description: string, slug: string, imageUrl: string | null, youtubeUrl: string | null }>}
 */
const getStrapiRelationList = (value) => {
  const data = value?.data !== undefined ? value.data : value;
  if (Array.isArray(data)) return data;
  return data ? [data] : [];
};

const normalizeKnowledgeHubBlogEntry = (entry, apiBaseUrl) => {
  const a = entry?.attributes ? { ...entry.attributes, id: entry.id } : entry;
  const slug = a?.Slug ?? a?.slug;
  if (!slug) return null;

  const imageUrl =
    getStrapiMediaUrl(a.image, apiBaseUrl) ||
    getStrapiMediaUrl(a.mobile_image, apiBaseUrl) ||
    null;

  return {
    title: a.title || "",
    description: a.description || "",
    slug: String(slug),
    imageUrl,
    youtubeUrl: a.youtube_url || null,
    rank: typeof a.rank === "number" ? a.rank : Number.MAX_SAFE_INTEGER,
  };
};

export const normalizeKnowledgeHubBlogs = (attrs, apiBaseUrl) => {
  if (!attrs) return [];

  const categoryBlogs = getStrapiRelationList(attrs.knowledge_hub_blogs)
    .flatMap((category) => {
      const cat = category?.attributes
        ? { ...category.attributes, id: category.id }
        : category;
      return getStrapiRelationList(cat?.blogs);
    })
    .map((entry) => normalizeKnowledgeHubBlogEntry(entry, apiBaseUrl))
    .filter(Boolean)
    .sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank;
      return (a.title || "").localeCompare(b.title || "");
    });

  const seen = new Set();
  return categoryBlogs
    .filter((item) => {
      if (!item?.slug || seen.has(item.slug)) return false;
      seen.add(item.slug);
      return true;
    })
    .map(({ rank, ...item }) => item);
};
