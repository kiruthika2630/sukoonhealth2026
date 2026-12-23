/**
 * Google Maps embed URLs for Sukoon facilities (aligned with about-us location tabs).
 * Used on disorder–location pages when Strapi does not provide mapEmbedUrl.
 */

export const MAP_EMBED_BY_HINT = {
  gurgaon:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.813415294173!2d77.08967297430192!3d28.424886393482037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d23cf1499e657%3A0xa54c170b0455a6f!2sSukoon%20Psychiatry%20Centre%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1688042567415!5m2!1sen!2sin",
  bengaluru:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.920728326508!2d77.56274069999999!3d13.040717700000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1771912820bb%3A0x5f873297a35cdaa9!2sSukoon%20Psychiatry%20Center%20-%20Bangalore!5e0!3m2!1sen!2sin!4v1714042830107!5m2!1sen!2sin",
  hyderabad:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.02285488776!2d78.4357883!3d17.4106908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9727ac9ebb35%3A0x716ed523e7281394!2sSukoon%20Psychiatry%20Centre%20-%20Hyderabad!5e0!3m2!1sen!2sin!4v1743072495390!5m2!1sen!2sin",
  /** Chhatarpur / recovery */
  chhatarpur:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.746046194712!2d77.16594257430462!3d28.48719369066806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1ff8db072777%3A0xa0e58d340685b21a!2sSukoon%20Recovery%20Centre%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1688042468519!5m2!1sen!2sin",
};

/**
 * @param {string} slug - Disorder-location slug from URL (e.g. bangalore, gurgaon, chattarpur-new-delhi)
 * @returns {string|null} Google Maps embed src, or null if unknown
 */
export function getMapEmbedSrcForLocationSlug(slug) {
  if (!slug || typeof slug !== "string") return null;
  const s = slug.toLowerCase();

  if (s.includes("gurgaon") || s.includes("gurugram")) return MAP_EMBED_BY_HINT.gurgaon;
  if (s.includes("bangalore") || s.includes("bengaluru")) return MAP_EMBED_BY_HINT.bengaluru;
  if (s.includes("hyderabad")) return MAP_EMBED_BY_HINT.hyderabad;
  if (
    s.includes("chattarpur") ||
    s.includes("chhatarpur") ||
    (s.includes("delhi") && !s.includes("gurgaon"))
  ) {
    return MAP_EMBED_BY_HINT.chhatarpur;
  }

  return null;
}
