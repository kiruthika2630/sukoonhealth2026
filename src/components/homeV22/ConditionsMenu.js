import React, { useState } from "react";
import { graphql, useStaticQuery } from "gatsby";
import { Icon } from "./ui";
import "./conditions.scss";

export default function ConditionsMenu({ mobile }) {
  const { allStrapiDisorder } = useStaticQuery(graphql`
    query SukoonConditionNavigation {
      allStrapiDisorder(sort: { title: ASC }) {
        nodes {
          slug
          title
          disorder_locations { slug title }
        }
      }
    }
  `);
  const [active, setActive] = useState(null);
  return (
    <div className="conditions-panel">
      <div className="condition-list">
        {!mobile && <b>Conditions</b>}
        <a href="/disorders/" onMouseEnter={() => !mobile && setActive(null)}>All conditions</a>
        {allStrapiDisorder.nodes.map(({ slug, title, disorder_locations }) => {
          if (!slug) return null;
          const cities = (disorder_locations || []).filter((city) => city.slug);
          const url = "/disorders/" + slug + "/";
          const expanded = active === slug;
          const id = (mobile ? "drawer-" : "header-") + slug;
          return (
            <div
              key={slug}
              className="condition-row"
              onMouseEnter={() => {
                if (!mobile && matchMedia("(hover: hover)").matches) setActive(slug);
              }}
              onKeyDown={(event) => {
                if (expanded && event.key === "Escape") {
                  event.stopPropagation();
                  event.currentTarget.querySelector("button")?.focus();
                  setActive(null);
                }
              }}
            >
              <a href={url}>{title.trim()}</a>
              {cities.length > 0 && (
                <>
                  <button
                    type="button"
                    aria-label={title.trim() + " locations"}
                    aria-controls={id}
                    aria-expanded={expanded}
                    onClick={(event) => {
                      const hover = !mobile && event.detail && matchMedia("(hover: hover)").matches;
                      setActive(expanded && !hover ? null : slug);
                    }}
                  >
                    <Icon name={mobile ? "chevron-down" : "chevron-right"} />
                  </button>
                  <div id={id} hidden={!expanded} className="condition-cities">
                    {!mobile && <b>{title.trim()}</b>}
                    {cities.map((city) => (
                      <a key={city.slug} href={url + city.slug.toLowerCase() + "/"}>
                        {city.title?.trim() || city.slug}
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
