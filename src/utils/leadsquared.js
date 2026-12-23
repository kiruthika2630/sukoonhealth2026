const addIfPresent = (attributes, key, value) => {
  if (value !== undefined && value !== null && `${value}`.trim() !== "") {
    attributes.push({ Attribute: key, Value: `${value}` });
  }
};

// Split a free-form "name" field into FirstName + LastName.
// "Shubham Kumar Singh" -> { firstName: "Shubham", lastName: "Kumar Singh" }
// "Shubham"             -> { firstName: "Shubham", lastName: "" }
const splitName = (fullName) => {
  if (!fullName) return { firstName: "", lastName: "" };
  const parts = `${fullName}`.trim().split(/\s+/);
  const firstName = parts.shift() || "";
  const lastName = parts.join(" ");
  return { firstName, lastName };
};

// Accept the host in any of these forms and normalize to the bare host:
//   api-in21.leadsquared.com
//   https://api-in21.leadsquared.com
//   https://api-in21.leadsquared.com/v2/
const normalizeLsqHost = (raw) => {
  const fallback = "api-in21.leadsquared.com";
  if (!raw) return fallback;
  return `${raw}`
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "") || fallback;
};

export const captureLeadToLsq = async ({ leadData = {}, searchBy } = {}) => {
  try {
    if (typeof window === "undefined" || !leadData) return;

    const host = normalizeLsqHost(process.env.GATSBY_LSQ_HOST);
    const accessKey = process.env.GATSBY_LSQ_ACCESS_KEY;
    const secretKey = process.env.GATSBY_LSQ_SECRET_KEY;
    const leadUpdateBehavior = process.env.GATSBY_LSQ_LEAD_UPDATE_BEHAVIOR;

    if (!accessKey || !secretKey) return;

    const query = new URLSearchParams({
      accessKey,
      secretKey,
    });

    if (leadUpdateBehavior) {
      query.set("LeadUpdateBehavior", leadUpdateBehavior);
    }

    const { firstName, lastName } = splitName(leadData.name);

    const attributes = [];
    addIfPresent(attributes, "FirstName", firstName);
    addIfPresent(attributes, "LastName", lastName);
    addIfPresent(attributes, "EmailAddress", leadData.email);
    addIfPresent(attributes, "Phone", leadData.phone);
    addIfPresent(attributes, "Mobile", leadData.phone);
    // Standard LSQ field — always exists on every account; guarantees the
    // user's message lands somewhere visible even if custom fields below
    // don't exist in the account schema.
    addIfPresent(attributes, "Notes", leadData.information);
    addIfPresent(attributes, "mx_Country", leadData.country);
    // Custom-field variants for the message / "Nature of Query" field.
    // LSQ silently drops attributes whose schema codes don't exist on the
    // account, so sending multiple spellings is safe. Once the real schema
    // code is confirmed in the LSQ portal, the rest can be trimmed.
    addIfPresent(attributes, "mx_Message", leadData.information);
    addIfPresent(attributes, "mx_Nature_of_Query", leadData.information);
    addIfPresent(attributes, "mx_NatureOfQuery", leadData.information);
    addIfPresent(attributes, "mx_Query", leadData.information);
    addIfPresent(attributes, "mx_Appointment_Type", leadData.type);
    addIfPresent(attributes, "mx_Website_URL", leadData.websiteUrl || window.location.href);

    if (searchBy) {
      addIfPresent(attributes, "SearchBy", searchBy);
    }

    if (window.MXCProspectId) {
      addIfPresent(attributes, "ProspectID", window.MXCProspectId);
    }

    if (attributes.length === 0) return;

    const response = await fetch(
      `https://${host}/v2/LeadManagement.svc/Lead.Capture?${query.toString()}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(attributes),
      }
    );

    if (!response.ok) {
      throw new Error(`LeadSquared capture failed with status ${response.status}`);
    }
  } catch (error) {
    // LSQ failures should not block core form submissions.
    // eslint-disable-next-line no-console
    console.error("LeadSquared capture failed:", error);
  }
};
