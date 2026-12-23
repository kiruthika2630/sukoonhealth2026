// Load environment variables from .env file
require('dotenv').config();

const path = require("path");
const fs = require("fs");
const { fetchDisorderSsgPayload, fetchDisorderLocationSsgPayload } = require("./scripts/fetch-disorder-ssg-data");

// Load redirects configuration
let redirectsConfig = [];
try {
  redirectsConfig = require('./redirects.json');
  if (!Array.isArray(redirectsConfig)) {
    redirectsConfig = [];
  }
} catch (e) {
  // redirects.json doesn't exist or is invalid, that's okay
  redirectsConfig = [];
}

// Define optional Strapi types to prevent build failures when content types are unavailable
exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions;

  // Define all Strapi types that might not exist if Strapi is unavailable or content types are missing
  // This allows the build to proceed with empty data when Strapi is unreachable
  const typeDefs = `
    type StrapiBlogContentData {
      content: String
    }

    type StrapiBlogContent {
      data: StrapiBlogContentData
    }

    type StrapiBlog implements Node {
      id: ID!
      Slug: String
      title: String
      description: String
      strapi_id: Int
      knowledge_centre: Boolean
      isPillar: Boolean
      schema_code: String
      keytakeaways: String
      keytakeaways_description: StrapiBlogKeyTakeawaysDescription
      youtube_url: String
      image: StrapiMedia
      mobile_image: StrapiMedia
      pillar: [StrapiBlogPillar]
      content: StrapiBlogContent
      blog_category: StrapiBlogCategory
      rank: Int
      publishedAt: Date @dateformat
      createdAt: Date @dateformat
      updatedAt: Date @dateformat
    }
    type STRAPI_WHITEPAPER implements Node @dontInfer {
      documentId: String
      title: String
      slug: String
      short_description: String
      abstract: [STRAPI_WHITEPAPERAbstract]
      authors: String
      published_date: Date @dateformat
      journal: String
      doi: String
      featured: Boolean
      rank: Int
      meta_title: String
      meta_description: String
      createdAt: Date @dateformat
      updatedAt: Date @dateformat
      publishedAt: Date @dateformat
      cover_image: STRAPI__MEDIA @link(by: "id", from: "cover_image___NODE")
      pdf_file: STRAPI__MEDIA @link(by: "id", from: "pdf_file___NODE")
      strapi_id: Int
      strapi_document_id_or_regular_id: String
     }
     type STRAPI_WHITEPAPERAbstract {
       type: String
       children: [STRAPI_WHITEPAPERAbstractChildren]
     }

     type STRAPI_WHITEPAPERAbstractChildren {
       text: String
       type: String
     }
    type StrapiPostContentData {
      content: String
    }

    type StrapiPostContent {
      data: StrapiPostContentData
    }

    type StrapiPost implements Node {
      id: ID!
      Slug: String
      title: String
      strapi_id: Int
      isPillar: Boolean
      url: String
      image: StrapiMedia
      mobile_image: StrapiMedia
      content: StrapiPostContent
      media_category: StrapiMediaCategory
      createdAt: Date @dateformat
    }

    type StrapiMedia {
      url: String
    }

    type StrapiMediaCategory implements Node {
      id: ID!
      Slug: String
      strapi_id: Int
      title: String
    }

    type StrapiBlogCategory implements Node {
      id: ID!
      Slug: String
      strapi_id: Int
      title: String
    }

    type StrapiBlogPillarDescriptionData {
      Description: String
    }

    type StrapiBlogPillarDescription {
      data: StrapiBlogPillarDescriptionData
    }

    type StrapiBlogPillar {
      Slug: String
      Title: String
      Description: StrapiBlogPillarDescription
    }

    type StrapiBlogKeyTakeawaysDescriptionData {
      keytakeaways_description: String
    }

    type StrapiBlogKeyTakeawaysDescription {
      data: StrapiBlogKeyTakeawaysDescriptionData
    }

    type StrapiLocation {
      Slug: String
    }

    type StrapiTeamMemberProfile {
      url: String
    }

    type StrapiMultidisciplinaryTeam implements Node {
      id: ID!
      Team: String
      Slug: String
      createdAt: Date @dateformat
      rank: Int
      strapi_id: Int
    }

    type StrapiTeamMember implements Node {
      id: ID!
      bio: String
      createdAt: Date @dateformat
      title: String
      profile: StrapiTeamMemberProfile
      publishedAt: Date @dateformat
      rank: Int
      qualification: String
      designation: String
      specialisation: String
      experience: String
      strapi_id: Int
      locations: [StrapiLocation]
      multidisciplinary_team: StrapiMultidisciplinaryTeam
      url: String
      Slug: String
      book_appoinment: Boolean
    }

    type StrapiSeoMetaImage {
      url: String
    }

    type StrapiSeoSeo {
      metaTitle: String
      metaImage: StrapiSeoMetaImage
      metaDescription: String
      keywords: String
      metaViewport: String
    }

    type StrapiSeo implements Node {
      id: ID!
      seo: StrapiSeoSeo
      title: String
      url: String
    }

    type StrapiDisorderParentRef {
      slug: String
    }

    type StrapiDisorder implements Node {
      id: ID!
      slug: String
      title: String
      strapi_id: Int
      schema_code: String
      disorder_locations: [StrapiDisorderLocation]
    }

    type StrapiDisorderLocation implements Node {
      id: ID!
      slug: String
      title: String
      strapi_id: Int
      schema_code: String
      image: StrapiMedia
      mobile_image: StrapiMedia
      updatedAt: Date @dateformat
      createdAt: Date @dateformat
      disorder: StrapiDisorderParentRef
    }

    type StrapiFaq implements Node {
      id: ID!
      title: String
      question: String
      answer: String
      category: String
      sub_category: String
      strapi_id: Int
    }

    type StrapiRedirect implements Node {
      id: ID!
      from: String
      to: String
      permanent: Boolean
      strapi_id: Int
    }
  `;

  if (process.env.STRAPI_DISABLE === "true") {
    // Whitepaper links still need the media type when the Strapi plugin is off.
    createTypes("type STRAPI__MEDIA implements Node @dontInfer { id: ID!, url: String }");
  }
  createTypes(typeDefs);
};

// Fix localFile___NODE fields that contain comma-separated IDs instead of arrays
// This is a known issue with gatsby-source-strapi when handling multiple media files
exports.onCreateNode = ({ node }) => {
  // Check if node has localFile___NODE field that's a string (comma-separated)
  if (node.localFile___NODE && typeof node.localFile___NODE === "string") {
    // Check if it contains commas (indicating multiple IDs)
    if (node.localFile___NODE.includes(",")) {
      // Split comma-separated IDs into an array
      const ids = node.localFile___NODE
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean);

      // Convert to array format that Gatsby expects
      // For single item, keep as string; for multiple, use array
      if (ids.length > 0) {
        node.localFile___NODE = ids.length === 1 ? ids[0] : ids;
      } else {
        // If empty after filtering, remove the field
        delete node.localFile___NODE;
      }
    }
  }

  // Recursively check nested fields that might have the same issue
  const fixLocalFileFields = (obj) => {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return;

    for (const key in obj) {
      if (key.includes("localFile") && key.includes("___NODE")) {
        if (typeof obj[key] === "string" && obj[key].includes(",")) {
          const ids = obj[key]
            .split(",")
            .map((id) => id.trim())
            .filter(Boolean);

          if (ids.length > 0) {
            obj[key] = ids.length === 1 ? ids[0] : ids;
          } else {
            // Set to null instead of deleting to avoid mutation issues
            obj[key] = null;
          }
        }
      } else if (typeof obj[key] === "object" && obj[key] !== null) {
        fixLocalFileFields(obj[key]);
      }
    }
  };

  fixLocalFileFields(node);
};

// Intercept page creation to handle redirects for pages with capital letters
exports.onCreatePage = ({ page, actions }) => {
  const { createPage, createRedirect } = actions;

  // Handle psychiatric-treatment-in-India redirect
  // Create the page at lowercase path and set up redirects
  if (page.path === "/mental-health-consultation/psychiatric-treatment-in-India/") {
    const newPath = "/mental-health-consultation/psychiatric-treatment-in-india/";

    // Create a new page at the lowercase path with all original properties
    createPage({
      ...page,
      path: newPath,
    });

    // Create redirects from old path to new path (for production builds)
    createRedirect({
      fromPath: "/mental-health-consultation/psychiatric-treatment-in-India/",
      toPath: "/mental-health-consultation/psychiatric-treatment-in-india/",
      isPermanent: true,
    });
    createRedirect({
      fromPath: "/mental-health-consultation/psychiatric-treatment-in-India",
      toPath: "/mental-health-consultation/psychiatric-treatment-in-india/",
      isPermanent: true,
    });
  }
};

// Define a template for blog post
exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage, createRedirect } = actions;

  // Create 301 redirects from redirects.json
  if (redirectsConfig.length > 0) {
    redirectsConfig.forEach(({ from, to, status = 301, force = true }) => {
      if (from && to) {
        const normalizeRedirectPath = (pathValue) =>
          pathValue ? pathValue.toLowerCase().replace(/\/$/, "") : "";
        const normalizedFrom = normalizeRedirectPath(from);
        const normalizedTo = normalizeRedirectPath(to);
        const redirectInBrowser = normalizedFrom !== normalizedTo;

        // Blog/page SSG paths are always lowercase; keep internal destinations
        // lowercase so mixed-case targets do not fall through to homepage SPA.
        const toPathNormalized =
          typeof to === "string" &&
          !to.startsWith("http://") &&
          !to.startsWith("https://")
            ? to.toLowerCase()
            : to;

        const addRedirect = (fromPath) => {
          // Never register from === to (causes ERR_TOO_MANY_REDIRECTS in nginx/AWS).
          if (fromPath === toPathNormalized) {
            reporter.warn(
              `Skipping noop redirect in redirects.json (fromPath === to): ${fromPath}`
            );
            return;
          }
          createRedirect({
            fromPath,
            toPath: toPathNormalized,
            isPermanent: status === 301,
            redirectInBrowser,
            force,
          });
        };

        addRedirect(from);

        // Register both /path and /path/ to avoid falling back to homepage
        // when incoming URL slash format differs from redirects.json.
        const fromHasWildcard = from.includes("*") || from.includes(":");
        const fromLooksAbsolute = from.startsWith("http://") || from.startsWith("https://");
        if (!fromHasWildcard && !fromLooksAbsolute) {
          const noSlash = from.replace(/\/+$/, "");
          const withSlash = noSlash === "" ? "/" : `${noSlash}/`;
          if (from !== noSlash) addRedirect(noSlash || "/");
          if (from !== withSlash) addRedirect(withSlash);
        }

        reporter.info(`Created redirect: ${from} → ${to} (${status})`);
      }
    });
  }

  const blogtemplate = path.resolve("./src/components/articleDetails/index.js");
  const posttemplate = path.resolve("./src/components/postDetail/index.js");
  const whitepapertemplate = path.resolve("./src/components/whitepaperDetail/index.js");
  // const experttemplate = path.resolve("./src/pages/index.js");
  const result = await graphql(
    `
      {
        allStrapiBlog {
          nodes {
            Slug
            id
            title
            knowledge_centre
            content {
              data {
                content
              }
            }
          }
        }
        allStrapiPost {
          nodes {
            Slug
            id
            title
            content {
              data {
                content
              }
            }
          }
        }
        allStrapiWhitepaper {
          nodes {
            slug
           }
        }
        allStrapiSeo {
          nodes {
            seo {
              metaTitle
              metaImage {
                url
              }
              metaDescription
              keywords
              metaViewport
            }
            title
            url
          }
        }
        allStrapiDisorder {
          nodes {
            slug
            title
            id
            strapi_id
            schema_code
            disorder_locations {
              slug
              title
              id
              strapi_id
              schema_code
            }
          }
        }
        allStrapiDisorderLocation {
          nodes {
            slug
            title
            id
            strapi_id
            schema_code
            disorder {
              slug
            }
          }
        }
        allStrapiRedirect {
          nodes {
            id
            from
            to
            permanent
          }
        }
      }
    `
  );

  // Handle errors gracefully - don't fail build if Strapi is unavailable
  if (result.errors) {
    reporter.warn(
      "Warning: There was an error loading Strapi articles. Building with empty data."
    );
    reporter.warn(result.errors);
    // Continue with empty arrays instead of failing
  }

  // Safely extract data, defaulting to empty arrays if data is missing
  const blog = result.data?.allStrapiBlog?.nodes || [];
  const posts = result.data?.allStrapiPost?.nodes || [];
  const whitepapers = result.data?.allStrapiWhitepaper?.nodes || [];
  const seoDatas = result.data?.allStrapiSeo?.nodes || [];
  const disorders = result.data?.allStrapiDisorder?.nodes || [];
  const disorderLocations = result.data?.allStrapiDisorderLocation?.nodes || [];
  const strapiRedirects = result.data?.allStrapiRedirect?.nodes || [];

  // Create redirects from Strapi CMS (published Redirect entries).
  // Match gatsby-config trailingSlash: "always" for internal destinations, and
  // register both /path and /path/ on "from" so Netlify matches real URLs.
  const SUKOON_ORIGINS = new Set([
    "https://sukoonhealth.com",
    "http://sukoonhealth.com",
    "https://www.sukoonhealth.com",
    "http://www.sukoonhealth.com",
  ]);

  const normalizeStrapiRedirectPath = (value, { allowExternal = false } = {}) => {
    if (!value || typeof value !== "string") return "";
    const trimmed = value.trim();
    try {
      if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
        const u = new URL(trimmed);
        if (SUKOON_ORIGINS.has(u.origin)) {
          let p = u.pathname || "/";
          p = p.replace(/\/+$/, "") || "/";
          return p.toLowerCase();
        }
        return allowExternal ? trimmed : "";
      }
      let p = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
      p = p.replace(/\/+$/, "") || "/";
      return p.toLowerCase();
    } catch {
      let p = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
      p = p.replace(/\/+$/, "") || "/";
      return p.toLowerCase();
    }
  };

  const ensureTrailingSlashInternal = (p) => {
    if (!p || typeof p !== "string") return p;
    if (p.startsWith("http://") || p.startsWith("https://")) return p;
    if (p === "/" || p.endsWith("/")) return p;
    return `${p}/`;
  };

  /** Compare internal paths ignoring trailing slash (matches trailingSlash: "always"). */
  const stripSlashForCompare = (p) => {
    if (!p || typeof p !== "string") return "";
    if (p.startsWith("http://") || p.startsWith("https://")) {
      try {
        const u = new URL(p);
        if (SUKOON_ORIGINS.has(u.origin)) {
          const path = (u.pathname || "/").replace(/\/+$/, "") || "/";
          return path.toLowerCase();
        }
        return p;
      } catch {
        return p;
      }
    }
    return (p.replace(/\/+$/, "") || "/").toLowerCase();
  };

  strapiRedirects.forEach((r) => {
    const fromPathVal = normalizeStrapiRedirectPath(r.from, { allowExternal: false });
    const toPathVal = normalizeStrapiRedirectPath(r.to, { allowExternal: true });
    if (!fromPathVal || !toPathVal) return;
    if (!toPathVal.startsWith("http") && fromPathVal === toPathVal) return;

    const toFinal = ensureTrailingSlashInternal(toPathVal);

    // Skip noop redirects where from and to are the same path (trailing slash only differs).
    if (
      !toFinal.startsWith("http://") &&
      !toFinal.startsWith("https://") &&
      stripSlashForCompare(fromPathVal) === stripSlashForCompare(toFinal)
    ) {
      reporter.warn(
        `Skipping Strapi redirect (same canonical path): ${r.from} → ${r.to}`
      );
      return;
    }

    // redirects.json: /locations/gurgaon → /psychiatric-hospital-in-gurgaon/
    // Strapi must not redirect the Gurgaon page back to /locations/gurgaon (ERR_TOO_MANY_REDIRECTS).
    if (
      stripSlashForCompare(fromPathVal) === "/psychiatric-hospital-in-gurgaon" &&
      stripSlashForCompare(toFinal) === "/locations/gurgaon"
    ) {
      reporter.warn(
        `Skipping Strapi redirect (Gurgaon → /locations/gurgaon conflicts with redirects.json): ${r.from} → ${r.to}`
      );
      return;
    }

    const addStrapiRedirect = (fromPath, toPath) => {
      createRedirect({
        fromPath,
        toPath,
        isPermanent: r.permanent !== false,
        redirectInBrowser: true,
        force: true,
      });
    };

    addStrapiRedirect(fromPathVal, toFinal);
    if (fromPathVal !== "/" && !fromPathVal.endsWith("/")) {
      addStrapiRedirect(`${fromPathVal}/`, toFinal);
    }
    reporter.info(`Created Strapi redirect: ${fromPathVal} → ${toFinal}`);
  });

  // const seo = result.data.allStrapiSeo.nodes;
  // const experts = result.data.allStrapiTeamMember.nodes;
  if (blog.length > 0) {
    blog.forEach((articleItem) => {
      const rawSlug = articleItem.Slug || "";
      const normalizedSlug = rawSlug.toLowerCase();

      // Blog detail pages are pre-rendered at build time (SSG) via articleDetails.
      if (rawSlug && rawSlug !== normalizedSlug) {
        createRedirect({
          fromPath: `/blog/${rawSlug}/`,
          toPath: `/blog/${normalizedSlug}/`,
          isPermanent: true,
        });
        createRedirect({
          fromPath: `/blog/${rawSlug}`,
          toPath: `/blog/${normalizedSlug}/`,
          isPermanent: true,
        });
      }

      const canonicalUrl = `https://www.sukoonhealth.com/blog/${normalizedSlug}/`;
      let seo = seoDatas.filter((item) => {
        if (!item.url) return false;
        const u = item.url.toString().trim().toLowerCase().replace(/\/+$/, "");
        const target = canonicalUrl.toLowerCase().replace(/\/+$/, "");
        const apexTarget = target.replace(
          "https://www.sukoonhealth.com",
          "https://sukoonhealth.com"
        );
        return u === target || u === apexTarget;
      });
      let staticSeo = {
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
      let pageSeo = seo.length > 0 ? { ...seo[0], url: canonicalUrl } : staticSeo;

      createPage({
        path: `/blog/${normalizedSlug}`,
        component: blogtemplate,
        context: {
          slug: rawSlug,
          seo: pageSeo,
        },
      });

      if (articleItem.knowledge_centre) {
        createPage({
          path: `/video/${normalizedSlug}`,
          component: blogtemplate,
          context: {
            slug: rawSlug,
            seo: pageSeo,
          },
        });
        if (rawSlug && rawSlug !== normalizedSlug) {
          createRedirect({
            fromPath: `/video/${rawSlug}/`,
            toPath: `/video/${normalizedSlug}/`,
            isPermanent: true,
          });
          createRedirect({
            fromPath: `/video/${rawSlug}`,
            toPath: `/video/${normalizedSlug}/`,
            isPermanent: true,
          });
        }
      }
    });
  }

  if (whitepapers.length > 0) {
    whitepapers.forEach((whitepaper) => {
      if (!whitepaper.slug) return;
      const normalizedSlug = whitepaper.slug.toLowerCase();
      createPage({
        path: `/whitepapers/${normalizedSlug}/`,
        component: whitepapertemplate,
        context: {
          slug: whitepaper.slug,
        },
      });
    });
  }

  if (posts.length > 0) {
    posts.forEach((articleItem) => {
      createPage({
        path: `/mediapost/${articleItem.Slug}`,
        component: posttemplate,
        context: {
          slug: articleItem.Slug,
        },
      });
    });

  }

  const disorderLocationTemplate = path.resolve("./src/components/disorderLocationDetails/index.js");
  const normalizeSeoUrl = (value) =>
    (value || "")
      .toString()
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\/(www\.)?sukoonhealth\.com/i, "https://www.sukoonhealth.com")
      .replace(/\/+$/, "");

  // Disorder location pages: /disorders/{disorder-slug}/{location-slug}/
  // Prefetch Strapi payloads at build time so nested pages also avoid a
  // client "Loading..." gate (same LCP/CLS issue as parent disorder pages).
  if (disorders.length > 0) {
    const locationFetchJobs = [];
    disorders.forEach((disorderItem) => {
      const parentSlug = disorderItem.slug || "";
      const locations = disorderItem.disorder_locations || [];
      locations.forEach((item) => {
        const rawSlug = item.slug || "";
        const normalizedSlug = rawSlug.toLowerCase();
        if (!parentSlug || !normalizedSlug) return;
        locationFetchJobs.push({
          parentSlug,
          rawSlug,
          normalizedSlug,
          item,
          key: `${parentSlug}/${normalizedSlug}`,
        });
      });
    });

    const locationSsgPayloads = await Promise.all(
      locationFetchJobs.map(async (job) => {
        const payload = await fetchDisorderLocationSsgPayload(
          job.rawSlug || job.normalizedSlug,
          job.parentSlug,
          reporter
        );
        return [job.key, payload];
      })
    );
    const locationSsgByKey = Object.fromEntries(locationSsgPayloads);
    const locationSsgOk = locationSsgPayloads.filter(([, p]) => p).length;
    reporter.info(
      `[disorder-location-ssg] Embedded build payloads for ${locationSsgOk}/${locationFetchJobs.length} location pages`
    );

    locationFetchJobs.forEach((job) => {
      const { parentSlug, rawSlug, normalizedSlug, item, key } = job;
      const canonicalUrl = `https://www.sukoonhealth.com/disorders/${parentSlug}/${normalizedSlug}/`;
      const canonicalUrlNormalized = normalizeSeoUrl(canonicalUrl);

      let seo = seoDatas.filter(
        (seoItem) => normalizeSeoUrl(seoItem.url) === canonicalUrlNormalized
      );

      let staticSeo = {
        title: item.title || "Sukoon Health",
        url: canonicalUrl,
        seo: {
          metaTitle: item.title || "Sukoon Health",
          metaDescription: "Sukoon Health Disorder Location",
          keywords: "Sukoon Health",
          metaImage: {
            url: "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp",
          },
          metaViewport: "width=device-width, initial-scale=1.0",
        },
      };

      let pageSeo = seo.length > 0 ? seo[0] : staticSeo;
      const ssg = locationSsgByKey[key] || null;

      createPage({
        path: `/disorders/${parentSlug}/${normalizedSlug}`,
        component: disorderLocationTemplate,
        context: {
          slug: rawSlug,
          disorderSlug: parentSlug,
          seo: pageSeo,
          schema_code: item.schema_code || null,
          ssgDisorderData: ssg?.disorderData || null,
          ssgDisorderRecord: ssg?.disorderRecord || null,
          ssgMapEmbedUrl: ssg?.mapEmbedUrl || null,
          ssgKnowledgeHubTitle: ssg?.knowledgeHubTitle || "Knowledge Hub",
          ssgLocationAttrs: ssg?.locationAttrs || null,
          ssgLcpImageUrl: ssg?.lcpImageUrl || null,
        },
      });

      if (rawSlug && rawSlug !== normalizedSlug) {
        createRedirect({
          fromPath: `/disorders/${parentSlug}/${rawSlug}/`,
          toPath: `/disorders/${parentSlug}/${normalizedSlug}/`,
          isPermanent: true,
        });
        createRedirect({
          fromPath: `/disorders/${parentSlug}/${rawSlug}`,
          toPath: `/disorders/${parentSlug}/${normalizedSlug}/`,
          isPermanent: true,
        });
      }
    });
  }

  // 301: legacy flat /disorder-location/{slug}/ -> /disorders/{parent}/{slug}/
  if (disorderLocations.length > 0) {
    disorderLocations.forEach((item) => {
      const rawSlug = item.slug || "";
      const normalizedSlug = rawSlug.toLowerCase();
      const parentFromRelation = item.disorder?.slug || "";
      if (!parentFromRelation || !normalizedSlug) return;
      const toPath = `/disorders/${parentFromRelation}/${normalizedSlug}/`;
      createRedirect({
        fromPath: `/disorder-location/${normalizedSlug}/`,
        toPath,
        isPermanent: true,
        redirectInBrowser: true,
        force: true,
      });
      createRedirect({
        fromPath: `/disorder-location/${normalizedSlug}`,
        toPath,
        isPermanent: true,
        redirectInBrowser: true,
        force: true,
      });
      if (rawSlug && rawSlug !== normalizedSlug) {
        createRedirect({
          fromPath: `/disorder-location/${rawSlug}/`,
          toPath,
          isPermanent: true,
          redirectInBrowser: true,
          force: true,
        });
        createRedirect({
          fromPath: `/disorder-location/${rawSlug}`,
          toPath,
          isPermanent: true,
          redirectInBrowser: true,
          force: true,
        });
      }
    });
  }

  // Create disorder pages dynamically from Strapi: /disorders/{slug}/
  // Prefetch full Strapi payloads at build time so pages are not gated on a
  // client "Loading..." fetch (primary mobile LCP / CLS regression).
  const disordertemplate = path.resolve("./src/pages/disorders/[disorder].js");
  if (disorders.length > 0) {
    const disorderSsgPayloads = await Promise.all(
      disorders.map(async (disorderItem) => {
        const payload = await fetchDisorderSsgPayload(
          disorderItem.slug,
          reporter
        );
        return [disorderItem.slug, payload];
      })
    );
    const disorderSsgBySlug = Object.fromEntries(disorderSsgPayloads);
    const ssgOkCount = disorderSsgPayloads.filter(([, p]) => p).length;
    reporter.info(
      `[disorder-ssg] Embedded build payloads for ${ssgOkCount}/${disorders.length} disorder pages`
    );

    disorders.forEach((disorderItem) => {
      const newCanonical = `https://www.sukoonhealth.com/disorders/${disorderItem.slug}/`;
      let seo = seoDatas.filter((item) => {
        const u = normalizeSeoUrl(item.url);
        return (
          u === normalizeSeoUrl(newCanonical) ||
          u ===
            normalizeSeoUrl(
              `https://www.sukoonhealth.com/disorder/${disorderItem.slug}/`
            ) ||
          u ===
            normalizeSeoUrl(
              `https://sukoonhealth.com/disorder/${disorderItem.slug}/`
            )
        );
      });
      let staticSeo = {
        title: disorderItem.title || "Sukoon Health",
        url: newCanonical,
        seo: {
          metaTitle: disorderItem.title || "Sukoon Health",
          metaDescription: "Sukoon Health - Mental Health Services",
          keywords: "Sukoon Health, Mental Health",
          metaImage: {
            url: "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp",
          },
          metaViewport: "width=device-width, initial-scale=1.0",
        },
      };
      let pageSeo =
        seo.length > 0 ? { ...seo[0], url: newCanonical } : staticSeo;

      const ssg = disorderSsgBySlug[disorderItem.slug] || null;

      createPage({
        path: `/disorders/${disorderItem.slug}`,
        component: disordertemplate,
        context: {
          slug: disorderItem.slug,
          strapiId: disorderItem.strapi_id,
          seo: pageSeo,
          schema_code: disorderItem.schema_code || null,
          // SSG bootstrap — used for first paint; client may soft-refresh.
          ssgDisorderData: ssg?.disorderData || null,
          ssgDisorderLocations: ssg?.disorderLocations || [],
          ssgDisorderRecord: ssg?.disorderRecord || null,
          ssgLcpImageUrl: ssg?.lcpImageUrl || null,
        },
      });

      createRedirect({
        fromPath: `/disorder/${disorderItem.slug}/`,
        toPath: `/disorders/${disorderItem.slug}/`,
        isPermanent: true,
        redirectInBrowser: true,
        force: true,
      });
      createRedirect({
        fromPath: `/disorder/${disorderItem.slug}`,
        toPath: `/disorders/${disorderItem.slug}/`,
        isPermanent: true,
        redirectInBrowser: true,
        force: true,
      });
    });
  }
  // if (experts.length > 0) {
  //   experts.forEach((expertItem) => {
  //     createPage({
  //       path: `/${expertItem.Slug}`,
  //       component: experttemplate,
  //       context: {
  //         slug: expertItem.Slug,
  //       },
  //     });
  //   });
  // }

  // Redirect from old route to new route (capital G to lowercase g)
  createRedirect({
    fromPath: `/psychiatric-hospital-in-Gurgaon/`,
    toPath: `/psychiatric-hospital-in-gurgaon/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/psychiatric-hospital-in-Gurgaon`,
    toPath: `/psychiatric-hospital-in-gurgaon/`,
    isPermanent: true,
  });

  // Redirect from psychiatrist-bengaluru to psychiatric-hospital-in-bengaluru
  createRedirect({
    fromPath: `/psychiatrist-bengaluru/`,
    toPath: `/psychiatric-hospital-in-bengaluru/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/psychiatrist-bengaluru`,
    toPath: `/psychiatric-hospital-in-bengaluru/`,
    isPermanent: true,
  });

  // Redirect from psychiatrist-hyderabad to psychiatric-hospital-in-hyderabad
  createRedirect({
    fromPath: `/psychiatrist-hyderabad/`,
    toPath: `/psychiatric-hospital-in-hyderabad/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/psychiatrist-hyderabad`,
    toPath: `/psychiatric-hospital-in-hyderabad/`,
    isPermanent: true,
  });

  // Redirect from weeklyRoutine to weeklyroutine
  createRedirect({
    fromPath: `/weeklyRoutine/`,
    toPath: `/weeklyroutine/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/weeklyRoutine`,
    toPath: `/weeklyroutine/`,
    isPermanent: true,
  });

  // Redirect old /blogs index URL to the new /blog index URL.
  createRedirect({
    fromPath: `/blogs/`,
    toPath: `/blog/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blogs`,
    toPath: `/blog/`,
    isPermanent: true,
  });

  // Redirect from blog/rTMS and blog/rtms to blog/what-is-rtms-in-india
  createRedirect({
    fromPath: `/blog/rTMS/`,
    toPath: `/blog/what-is-rtms-in-india/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/rTMS`,
    toPath: `/blog/what-is-rtms-in-india/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/rtms/`,
    toPath: `/blog/what-is-rtms-in-india/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/rtms`,
    toPath: `/blog/what-is-rtms-in-india/`,
    isPermanent: true,
  });

  // Redirect capital-cased Ketamine-Therapy slug to the lowercase blog post.
  // The page is pre-rendered only at the lowercase path.
  createRedirect({
    fromPath: `/blog/Ketamine-Therapy/`,
    toPath: `/blog/ketamine-therapy/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/Ketamine-Therapy`,
    toPath: `/blog/ketamine-therapy/`,
    isPermanent: true,
  });

  // Redirect from rehabilitation-services/alcohol-deaddiction/2 to rehabilitation-services/alcohol-deaddiction/
  createRedirect({
    fromPath: `/rehabilitation-services/alcohol-deaddiction/2/`,
    toPath: `/rehabilitation-services/alcohol-deaddiction/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/rehabilitation-services/alcohol-deaddiction/2`,
    toPath: `/rehabilitation-services/alcohol-deaddiction/`,
    isPermanent: true,
  });

  // Redirect from blog/different-types-of-addiction-that-indians-should-know-about-1 to blog/different-types-of-addiction
  createRedirect({
    fromPath: `/blog/different-types-of-addiction-that-indians-should-know-about-1/`,
    toPath: `/blog/different-types-of-addiction/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/different-types-of-addiction-that-indians-should-know-about-1`,
    toPath: `/blog/different-types-of-addiction/`,
    isPermanent: true,
  });

  // Redirect from blog/anorexia-nervosa and blog/anorexia-nervosa-blog to blog/anorexia-nervosa-symptoms-prevention-treatment
  createRedirect({
    fromPath: `/blog/anorexia-nervosa/`,
    toPath: `/blog/anorexia-nervosa-symptoms-prevention-treatment/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/anorexia-nervosa`,
    toPath: `/blog/anorexia-nervosa-symptoms-prevention-treatment/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/anorexia-nervosa-blog/`,
    toPath: `/blog/anorexia-nervosa-symptoms-prevention-treatment/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/anorexia-nervosa-blog`,
    toPath: `/blog/anorexia-nervosa-symptoms-prevention-treatment/`,
    isPermanent: true,
  });

  // Redirect from blog/Bulimia-Nervosa to blog/bulimia-nervosa-treatment-in-india
  createRedirect({
    fromPath: `/blog/Bulimia-Nervosa/`,
    toPath: `/blog/bulimia-nervosa-treatment-in-india/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/Bulimia-Nervosa`,
    toPath: `/blog/bulimia-nervosa-treatment-in-india/`,
    isPermanent: true,
  });

  // Redirect from eating-disorder to blog/eating-disorder-treatment-india
  createRedirect({
    fromPath: `/eating-disorder/`,
    toPath: `/blog/eating-disorder-treatment-india/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/eating-disorder`,
    toPath: `/blog/eating-disorder-treatment-india/`,
    isPermanent: true,
  });

  // Redirect from blog/eating-disorder to blog/eating-disorder-treatment-india
  createRedirect({
    fromPath: `/blog/eating-disorder/`,
    toPath: `/blog/eating-disorder-treatment-india/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/eating-disorder`,
    toPath: `/blog/eating-disorder-treatment-india/`,
    isPermanent: true,
  });

  // Redirect from blog/body-dysmorphic to blog/body-dysmorphic-disorder-in-india
  createRedirect({
    fromPath: `/blog/body-dysmorphic/`,
    toPath: `/blog/body-dysmorphic-disorder-in-india/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/body-dysmorphic`,
    toPath: `/blog/body-dysmorphic-disorder-in-india/`,
    isPermanent: true,
  });

  // Redirect from blog/Understanding-Psychosis-and-Treatment-Methods to blog/understanding-psychosis-causes-and-treatments-india
  createRedirect({
    fromPath: `/blog/Understanding-Psychosis-and-Treatment-Methods/`,
    toPath: `/blog/understanding-psychosis-causes-and-treatments-india/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/Understanding-Psychosis-and-Treatment-Methods`,
    toPath: `/blog/understanding-psychosis-causes-and-treatments-india/`,
    isPermanent: true,
  });

  // Redirect from blog/Obsessive-Compulsive-Disorder-vs-Obsessive-Compulsive-Personality-Disorder to blog/ocd-vs-ocpd-disgnosis-and-treatment-in-India
  createRedirect({
    fromPath: `/blog/Obsessive-Compulsive-Disorder-vs-Obsessive-Compulsive-Personality-Disorder/`,
    toPath: `/blog/ocd-vs-ocpd-disgnosis-and-treatment-in-India/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/Obsessive-Compulsive-Disorder-vs-Obsessive-Compulsive-Personality-Disorder`,
    toPath: `/blog/ocd-vs-ocpd-disgnosis-and-treatment-in-India/`,
    isPermanent: true,
  });



  // Redirect from blog/signs-of-social-media-addiction-and-how-to-manage-it to blog/how-to-manage-social-media-addiction-in-indian-teens
  createRedirect({
    fromPath: `/blog/signs-of-social-media-addiction-and-how-to-manage-it/`,
    toPath: `/blog/how-to-manage-social-media-addiction-in-indian-teens/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/signs-of-social-media-addiction-and-how-to-manage-it`,
    toPath: `/blog/how-to-manage-social-media-addiction-in-indian-teens/`,
    isPermanent: true,
  });





  // Redirect from blogs/signs-of-social-media-addiction-and-how-to-manage-it to blog/how-to-manage-social-media-addiction-in-indian-teens
  createRedirect({
    fromPath: `/blogs/signs-of-social-media-addiction-and-how-to-manage-it/`,
    toPath: `/blog/how-to-manage-social-media-addiction-in-indian-teens/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blogs/signs-of-social-media-addiction-and-how-to-manage-it`,
    toPath: `/blog/how-to-manage-social-media-addiction-in-indian-teens/`,
    isPermanent: true,
  });

  // Redirect from blog/inpatient-vs-outpatient-care-in-India-with-Sukoon to blog/inpatient-vs-patient-alcohol-dependence-syndrome
  createRedirect({
    fromPath: `/blog/inpatient-vs-outpatient-care-in-India-with-Sukoon/`,
    toPath: `/blog/cocaine-addiction-symptoms-causes-and-treatment-in-india/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/cocaine-addiction-effects-symptoms-causes/`,
    toPath: `/blog/inpatient-vs-patient-alcohol-dependence-syndrome/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/performance-enhancing-drugs/`,
    toPath: `/blog/ped-usage-and-management-in-indian-sports/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/why-is-psychiatric-medication-important/`,
    toPath: `/blog/importance-of-psychiatric-medication-in-india/`,
    isPermanent: true,
  });
  createRedirect({
    fromPath: `/blog/understanding-drug-and-alcohol-addiction/`,
    toPath: `/blog/break-free-from-drug-and-alcohol-addiction/`,
    isPermanent: true,
  });

  // Legacy /conditions/ hub → /disorders/ (conditions master page now lives here)
  createRedirect({
    fromPath: `/conditions/`,
    toPath: `/disorders/`,
    isPermanent: true,
    redirectInBrowser: true,
    force: true,
  });
  createRedirect({
    fromPath: `/conditions`,
    toPath: `/disorders/`,
    isPermanent: true,
    redirectInBrowser: true,
    force: true,
  });
};
// exports.onPostBuild = ({ reporter }) => {
// exports.onPostBuild = ({ reporter }) => {
//   const sitemapIndexContent = `
//       <?xml version="1.0" encoding="UTF-8"?>
//       <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
//         <sitemap>
//           <loc>https://sukoonhealth.com/page-sitemap.xml</loc>
//         </sitemap>
//         <sitemap>
//           <loc>https://sukoonhealth.com/post-sitemap.xml</loc>
//         </sitemap>
//       </sitemapindex>
//     `;

//   const publicPath = path.join(__dirname, "public", "sitemap-index.xml");
//   if (!fs.existsSync(publicPath)) {
//     fs.mkdirSync(publicPath, { recursive: true });
//   }

//   fs.writeFileSync(
//     path.join(publicPath, "sitemap-index.xml"),
//     sitemapIndexContent.trim() // Remove any unintended whitespace
//   );

//   reporter.info("Generated sitemap-index.xml with child sitemaps.");
// };
exports.onPostBuild = async ({ reporter, store }) => {
  // Netlify: _redirects (only used if you deploy there). AWS: use aws-redirects.json
  // (hostRedirects + pathRedirects) with nginx, CloudFront Functions, or ALB — see AWS_WWW_REDIRECT.md.
  const redirectList = store.getState().redirects || [];
  const netlifyLines = [];
  const awsRedirects = [];

  const pushAws = (fromPath, toPath, isPermanent) => {
    if (!fromPath || toPath === undefined || toPath === null) return;
    awsRedirects.push({
      from: fromPath,
      to: toPath,
      statusCode: isPermanent !== false ? 301 : 302,
    });
  };

  // Must appear before /* in _redirects (previously only in netlify.toml — never matched)
  netlifyLines.push(
    "/blog/symptoms-and-causes-of-asperger-syndrome/  /blog/aspergers-syndrome-awareness-in-india/  301!"
  );
  netlifyLines.push(
    "/blog/symptoms-and-causes-of-asperger-syndrome  /blog/aspergers-syndrome-awareness-in-india/  301!"
  );
  pushAws(
    "/blog/symptoms-and-causes-of-asperger-syndrome/",
    "/blog/aspergers-syndrome-awareness-in-india/",
    true
  );
  pushAws(
    "/blog/symptoms-and-causes-of-asperger-syndrome",
    "/blog/aspergers-syndrome-awareness-in-india/",
    true
  );

  redirectList.forEach((r) => {
    if (!r?.fromPath || r?.toPath === undefined || r?.toPath === null) return;
    if (r.fromPath === r.toPath) {
      reporter.warn(
        `Skipping noop redirect in _redirects / aws-redirects.json: ${r.fromPath}`
      );
      return;
    }
    const status = r.isPermanent !== false ? 301 : 302;
    const force = r.force ? "!" : "";
    netlifyLines.push(`${r.fromPath}  ${r.toPath}  ${status}${force}`);
    pushAws(r.fromPath, r.toPath, r.isPermanent);
  });
  // No "/*" catch-all: gatsby-adapter-netlify appends the /api function routes after
  // these lines, and Netlify uses the first match. Unknown URLs get the 404 page.
  const redirectsOut = path.join(__dirname, "public", "_redirects");
  fs.writeFileSync(redirectsOut, netlifyLines.join("\n"), "utf-8");
  reporter.info(
    `Wrote ${netlifyLines.length} Netlify redirect lines to public/_redirects`
  );

  const awsOut = path.join(__dirname, "public", "aws-redirects.json");
  const awsPayload = {
    hostRedirects: [
      {
        fromHost: "sukoonhealth.com",
        to: "https://www.sukoonhealth.com",
        statusCode: 301,
        preservePath: true,
        preserveQuery: true,
      },
    ],
    pathRedirects: awsRedirects,
  };
  fs.writeFileSync(awsOut, `${JSON.stringify(awsPayload, null, 2)}\n`, "utf-8");
  reporter.info(
    `Wrote ${awsRedirects.length} path redirect(s) and ${awsPayload.hostRedirects.length} host redirect(s) to public/aws-redirects.json`
  );

  const {
    loadRedirectsJson,
    loadAwsRedirectsJson,
    mergeRedirects,
    generateNginxConf,
    writeStaticRedirectStubs,
  } = require("./scripts/nginx-redirect-utils");
  const mergedRedirects = mergeRedirects([
    loadRedirectsJson(__dirname),
    loadAwsRedirectsJson(__dirname),
  ]);
  const publicDir = path.join(__dirname, "public");
  const stubCount = writeStaticRedirectStubs(mergedRedirects, publicDir);
  reporter.info(`Wrote ${stubCount} static redirect stub(s) under public/`);

  const nginxConf = generateNginxConf(mergedRedirects, {
    generatedBy: "gatsby-node.js onPostBuild",
  });
  const nginxOut = path.join(publicDir, "nginx-redirects-locations.conf");
  fs.writeFileSync(nginxOut, nginxConf, "utf-8");
  reporter.info(`Wrote nginx redirect config to ${nginxOut}`);

  const sitemapPath = "./public/sitemap-page.xml";

  if (fs.existsSync(sitemapPath)) {
    let sitemapContent = fs.readFileSync(sitemapPath, "utf-8");
    sitemapContent = sitemapContent.replace(
      /<loc>(.*?)<\/loc>/g,
      (match, url) => {
        const correctedUrl = url.endsWith("/") ? url : `${url}/`;
        return `<loc>${correctedUrl}</loc>`;
      }
    );

    fs.writeFileSync(sitemapPath, sitemapContent, "utf-8");
    reporter.info("Trailing slashes enforced in sitemap.xml");
  }
  const postsitemapPath = "./public/sitemap-post.xml";

  if (fs.existsSync(postsitemapPath)) {
    let sitemapContent = fs.readFileSync(postsitemapPath, "utf-8");
    sitemapContent = sitemapContent.replace(
      /<loc>(.*?)<\/loc>/g,
      (match, url) => {
        const correctedUrl = url.endsWith("/") ? url : `${url}/`;
        return `<loc>${correctedUrl}</loc>`;
      }
    );

    fs.writeFileSync(postsitemapPath, sitemapContent, "utf-8");
    reporter.info("Trailing slashes enforced in sitemap.xml");
  }
};
