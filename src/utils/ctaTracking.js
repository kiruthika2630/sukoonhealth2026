/** Visible label and GTM Click Text filter value for disorder Learn more CTAs */
export const LEARN_MORE_CLICK_TEXT = "Learn more";

/** GA4 event name configured in GTM tag "GA4 Event - Learn more Click" */
export const LEARN_MORE_GA4_EVENT = "Learnmore_Sukoonhealth.com";

/** GA4 measurement ID from GTM tag "GA4 Event - Learn more Click" */
export const GA4_MEASUREMENT_ID =
  process.env.GATSBY_GA4_MEASUREMENT_ID || "G-8MDW6E4M0V";

export const trackCtaClick = ({
  ctaName,
  ctaLocation,
  destination = "",
  ...extra
}) => {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "cta_click",
    cta_name: ctaName || "",
    cta_location: ctaLocation || "",
    cta_destination: destination || "",
    ...extra,
  });
};

/**
 * Disorder pages: Learn more CTA. Pushes cta_click plus a custom dataLayer event
 * that GTM can use (Custom Event trigger on LEARN_MORE_GA4_EVENT) when the
 * built-in Click trigger does not match link-based CTAs.
 */
export const trackLearnMoreClick = ({
  ctaLocation,
  destination = "",
} = {}) => {
  if (typeof window === "undefined") return;

  const eventParams = {
    click_text: LEARN_MORE_CLICK_TEXT,
    link_url: destination || "",
    cta_location: ctaLocation || "",
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: LEARN_MORE_GA4_EVENT,
    ...eventParams,
  });

  /* Fires GA4 even when GTM click trigger does not match (SPA / React buttons). */
  if (typeof window.gtag === "function") {
    window.gtag("event", LEARN_MORE_GA4_EVENT, eventParams);
  }

  trackCtaClick({
    ctaName: LEARN_MORE_CLICK_TEXT,
    ctaLocation,
    destination,
  });
};
