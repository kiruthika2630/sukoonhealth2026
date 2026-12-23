/**
 * @type {import('gatsby').GatsbyConfig}
 */

// Load environment variables from .env file
require('dotenv').config();

// Gatsby embeds GATSBY_ variables in client JavaScript.
if (["GATSBY_STRAPI_ACCESS_TOKEN", "GATSBY_LSQ_ACCESS_KEY", "GATSBY_LSQ_SECRET_KEY"].some(key => process.env[key])) {
  throw new Error("Remove browser-prefixed API credentials before building. Use server-only credentials.");
}

// Strapi API configuration - can be overridden with environment variables
const strapiConfig = {
  apiURL: process.env.STRAPI_API_URL || "https://sukoon-backend-tr0r.onrender.com/",
  accessToken: process.env.STRAPI_ACCESS_TOKEN || process.env.STRAPI_TOKEN,
  collectionTypes: [
    {
      singularName: "blog",
    },
    {
      singularName: "whitepaper",
      queryParams: {
        populate: "*",
     },
    },
    {
      singularName: "post",
    },
    {
      singularName: "team-member",
    },
    {
      singularName: "disorder",
      queryParams: {
        populate: {
          disorder_locations: {
            populate: {
              image: true,
              mobile_image: true,
            },
          },
          knowledge_hub_blogs: {
            populate: {
              blogs: {
                populate: {
                  image: true,
                  mobile_image: true,
                  blog_category: true,
                },
              },
            },
          },
          DisorderDynamicZones: {
            on: {
              "disorder.disorder-banner": {
                populate: {
                  imageDesktop: true,
                  imageMobile: true,
                  doctorImage: true,
                },
              },
              "disorder.symptoms": {
                populate: {
                  cards: {
                    populate: {
                      icon: true,
                      image: true,
                    },
                  },
                },
              },
              "disorder.disorder-steps": {
                populate: {
                  steps: {
                    populate: {
                      icon: true,
                      image: true,
                    },
                  },
                },
              },
              "disorder.disorder-support": {
                populate: {
                  cards: {
                    populate: {
                      icon: true,
                      image: true,
                    },
                  },
                },
              },
              "disorder.disorder-unique": {
                populate: {
                  uniques: {
                    populate: {
                      icon: true,
                      image: true,
                    },
                  },
                },
              },
              "disorder.disorder-testimonial": {
                populate: {
                  testimonials: {
                    populate: {
                      icon: true,
                      image: true,
                    },
                  },
                },
              },
              "disorder.disorder-faqs": {
                populate: {
                  faqs: true,
                },
              },
              "disorder.disorder-experts": {
                populate: {
                  experts: {
                    populate: {
                      image: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    {
      singularName: "disorder-location",
      queryParams: {
        populate: {
          image: true,
          mobile_image: true,
          disorder: true,
          knowledge_hub_blogs: {
            populate: {
              blogs: {
                populate: {
                  image: true,
                  mobile_image: true,
                  blog_category: true,
                },
              },
            },
          },
          DisorderDynamicZones: {
            on: {
              "disorder.disorder-banner": {
                populate: {
                  imageDesktop: true,
                  imageMobile: true,
                  doctorImage: true,
                },
              },
              "disorder.symptoms": {
                populate: {
                  cards: {
                    populate: {
                      icon: true,
                      image: true,
                    },
                  },
                },
              },
              "disorder.disorder-steps": {
                populate: {
                  steps: {
                    populate: {
                      icon: true,
                      image: true,
                    },
                  },
                },
              },
              "disorder.disorder-support": {
                populate: {
                  cards: {
                    populate: {
                      icon: true,
                      image: true,
                    },
                  },
                },
              },
              "disorder.disorder-unique": {
                populate: {
                  uniques: {
                    populate: {
                      icon: true,
                      image: true,
                    },
                  },
                },
              },
              "disorder.disorder-testimonial": {
                populate: {
                  testimonials: {
                    populate: {
                      icon: true,
                      image: true,
                    },
                  },
                },
              },
              "disorder.disorder-faqs": {
                populate: {
                  faqs: true,
                },
              },
              "disorder.disorder-experts": {
                populate: {
                  experts: {
                    populate: {
                      image: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    {
      singularName: "seo",
      queryParams: {
        populate: {
          metaImage: "*",
        },
      },
    },
    {
      singularName: "faq",
      queryParams: {
        populate: "*",
      },
    },
    {
      singularName: "redirect",
    },
  ],
  queryLimit: 1000,
};

const plugins = [
    "gatsby-plugin-sass",
    "gatsby-plugin-styled-components",
    "gatsby-plugin-image",
    "gatsby-plugin-no-sourcemaps",
    ...(process.env.NETLIFY === "true" ? ["gatsby-plugin-netlify"] : []),
    {
      resolve: "gatsby-plugin-manifest",
      options: {
        icon: "src/images/favicon.svg",
      },
    },
  ...(process.env.STRAPI_DISABLE === "true"
    ? []
    : [
    {
      resolve: "gatsby-source-strapi",
      options: strapiConfig,
    },
      ]),
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "images",
        path: "./src/images/",
      },
      __key: "images",
    },
    {
      resolve: `gatsby-plugin-advanced-sitemap`,
      options: {
        query: `
          {
            allStrapiBlog {
              edges {
                node {
                  Slug
                  id
                  knowledge_centre
                }
              }
            }
            allSitePage {
              edges {
                node {
                  id
                  path
                }
              }
            }
          }
        `,
        mapping: {
          allStrapiBlog: {
            sitemap: `post`,
            serializer: (edges) => {
              const urls = edges.map((edge) => ({
                node: {
                  url: edge.node.knowledge_centre
                    ? `/video/${edge.node.Slug}/`
                    : `/blog/${edge.node.Slug}/`,
                  id: `SitePage /${edge.node.Slug}`,
                  slug: edge.node.knowledge_centre
                    ? `/video/${edge.node.Slug}`
                    : `/blog/${edge.node.Slug}`,
                  path: edge.node.knowledge_centre
                    ? `/video/${edge.node.Slug}`
                    : `/blog/${edge.node.Slug}`,
                  lastmod: new Date().toISOString(),
                  priority: "0.6",
                  changefreq: "weekly",
                },
              }));
              return urls;
            },
          },
          allSitePage: {
            sitemap: `page`,
            serializer: (edges) => {
              // Filter out blog and video pages (they're in post sitemap)
              // Also exclude 404, dev-404, and other system pages
              const filteredEdges = edges.filter(
                (edge) =>
                  !edge.node.path.startsWith("/blog/") &&
                  !edge.node.path.startsWith("/video/") &&
                  !edge.node.path.startsWith("/dev-404-page/") &&
                  edge.node.path !== "/404/" &&
                  edge.node.path !== "/404.html"
              );
              
              // Define priority and changefreq based on page importance
              const getPriority = (path) => {
                if (path === "/") return "1.0";
                if (path.includes("/psychiatrist-") || path.includes("/psychiatric-hospital-") || path.includes("/rehabilitation-centre-")) return "0.9";
                if (path.includes("/psychiatric-services/") || path.includes("/rehabilitation-services/") || path.includes("/mental-health-consultation/")) return "0.8";
                return "0.7";
              };
              
              const getChangefreq = (path) => {
                if (path === "/") return "daily";
                if (path.includes("/psychiatrist-") || path.includes("/psychiatric-hospital-") || path.includes("/rehabilitation-centre-")) return "weekly";
                return "monthly";
              };
              
              const newurls = filteredEdges.map((edge) => ({
                node: {
                  url: edge.node.path.endsWith("/")
                    ? edge.node.path
                    : `${edge.node.path}/`,
                  id: edge.node.id,
                  slug: edge.node.path,
                  lastmod: new Date().toISOString(),
                  priority: getPriority(edge.node.path),
                  changefreq: getChangefreq(edge.node.path),
                },
              }));
              return newurls;
            },
          },
        },
        createLinkInHead: true,
        addUncaughtPages: true,
      },
    },
    {
      resolve: "gatsby-plugin-robots-txt",
      options: {
        policy: [{ userAgent: "*", allow: "/" }],
      },
    },
];

module.exports = {
  siteMetadata: {
    title: "Sukoon",
    siteUrl: "https://www.sukoonhealth.com/",
    description:
      "Sukoon Health is one of India’s most premium mental health institutions, focused on rehabilitation, psychiatric care and mental health treatments. Connect with us!",
  },
  flags: {
    DEV_SSR: process.env.GATSBY_DEV_SSR === "true",
  },
  trailingSlash: "always",
  plugins,
};
