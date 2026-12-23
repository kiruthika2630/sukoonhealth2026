// For client-side (browser) access, Gatsby requires GATSBY_ prefix
// These are embedded at build time
const baseUrl = (process.env.GATSBY_STRAPI_API_URL || process.env.STRAPI_API_URL || "https://sukoon-backend-tr0r.onrender.com") + "/api/";
const headerConfig = {
  Authorization:
    "Bearer " + (process.env.GATSBY_STRAPI_ACCESS_TOKEN || process.env.STRAPI_TOKEN || ""),
  "Content-Type": "application/json",
};

export const apiRequest = async (url, data, method) => {
    if (process.env.NODE_ENV === "development" && !["GET", "HEAD"].includes(String(method).toUpperCase())) {
    console.warn("API write blocked in local development");
    return {
      status: 403,
      body: { message: "API writes disabled in local development" },
    };
  }

  try {
    const response = await fetch(`${baseUrl + url}`, {
      method,
      headers: headerConfig,
      body: JSON.stringify(data),
    });
    const responseDatas = response.json().then((responsedata) => ({
      status: response.status,
      body: responsedata,
    }));
    return responseDatas;
  } catch (error) {
    return error;
  }
};
export const getapiRequest = async (url, data, method) => {
  try {
    const response = await fetch(`${baseUrl + url}`, {
      method,
      headers: headerConfig,
    });
    const responseDatas = response.json().then((responsedata) => ({
      status: response.status,
      body: responsedata,
    }));
    return responseDatas;
  } catch (error) {
    return error;
  }
};

export const postMethod = async (url, data) => {
  const apiResp = await apiRequest(url, data, "POST");
  return apiResp;
};

export const getMediaDatas = async (params) => {
  const apiResp = await getapiRequest(params, {}, "GET");
  return apiResp;
};
