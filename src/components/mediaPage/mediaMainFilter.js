import React, { useState } from "react";
import { graphql, useStaticQuery } from "gatsby";
import { Icon } from "../homeV22/ui";

const publishers = {
  "healthcareradius.in": "Healthcare Radius",
  "thehindubusinessline.com": "BusinessLine",
  "indiamedtoday.com": "IndiaMedToday",
  "financialexpress.com": "Financial Express",
  "newindianexpress.com": "The New Indian Express",
  "biospectrumindia.com": "BioSpectrum India",
  "businesstoday.in": "Business Today",
  "health.economictimes.indiatimes.com": "ETHealthworld",
  "hindustantimes.com": "Hindustan Times",
  "afaqs.com": "afaqs!",
  "moneycontrol.com": "Moneycontrol",
  "passionateinmarketing.com": "Passionate in Marketing",
  "theprint.in": "ThePrint",
};

function publisherName(url) {
  const domain = url.split("/")[2]?.replace(/^www\./, "");
  return publishers[domain] || domain;
}

export default function MediaMainFilter() {
  const { allStrapiPost, allStrapiMediaCategory } = useStaticQuery(graphql`
    query MyPostsQuery {
      allStrapiPost {
        nodes {
          strapi_id
          title
          url
          image {
            url
          }
          media_category {
            Slug
          }
        }
      }
      allStrapiMediaCategory {
        nodes {
          Slug
          title
        }
      }
    }
  `);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  const stories = allStrapiPost.nodes.filter(
    (post) =>
      post.url &&
      (!category || post.media_category?.Slug === category) &&
      post.title?.toLowerCase().includes(term)
  );

  return (
    <section className="warm" id="coverage">
      <div className="wrap">
        <div className="expert-intro">
          <h2>Sukoon in the News</h2>
        </div>
        <div className="media-filters">
          <div>
            <label htmlFor="media-category">Category</label>
            <select
              id="media-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">All categories</option>
              {allStrapiMediaCategory.nodes.map(({ Slug, title }) => (
                <option key={Slug} value={Slug}>
                  {title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="media-search">Search</label>
            <input
              id="media-search"
              type="search"
              placeholder="Search by headline"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>
        <div className="media-status">
          <span role="status">
            {stories.length
              ? stories.length + (stories.length === 1 ? " story" : " stories")
              : "No matching stories"}
          </span>
          {(category || search) && (
            <button
              type="button"
              onClick={() => {
                setCategory("");
                setSearch("");
              }}
            >
              Clear filters
            </button>
          )}
        </div>
        <div className="media-stories">
          {stories.map(({ strapi_id, title, url, image }) => (
            <a
              className="card location"
              key={strapi_id}
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              {image?.url && <img loading="lazy" src={image.url} alt="" />}
              <span className="eyebrow">{publisherName(url)}</span>
              <h3>{title}</h3>
              <strong>Read Full Story <Icon name="arrow-right" /></strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
