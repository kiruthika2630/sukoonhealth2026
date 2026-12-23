import {
  getStrapiConfig,
  buildDisorderPopulateParams,
  buildDisorderLocationPopulateParams,
} from "../../scripts/fetch-disorder-ssg-data";

// Only expose the published views used by navigation and the two page templates.
export default async function disorderContent(req, res) {
  if (req.method !== "GET") return res.status(405).end();
  const { view, slug, parent } = req.query;
  const validSlug = value => typeof value === "string" && /^[\w-]{1,255}$/.test(value);
  let path;
  if (view === "menu") {
    path = "disorders?populate[disorder_locations][fields][0]=slug&populate[disorder_locations][fields][1]=title&_clientFetch=true&pagination[pageSize]=100";
  } else if (view === "disorder" && validSlug(slug)) {
    path = `disorders?${buildDisorderPopulateParams(slug)}`;
  } else if (view === "location" && validSlug(slug) && (!parent || validSlug(parent))) {
    path = `disorder-locations?${buildDisorderLocationPopulateParams(slug, parent)}`;
  } else {
    return res.status(400).end();
  }

  const { apiURL, accessToken } = getStrapiConfig();
  if (!accessToken) return res.status(503).end();
  try {
    const response = await fetch(`${apiURL}/api/${path}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return res.status(response.status).end();
    const { data } = await response.json();
    res.setHeader("Cache-Control", "public, max-age=60, s-maxage=300");
    return res.json({ data });
  } catch {
    return res.status(502).end();
  }
}
