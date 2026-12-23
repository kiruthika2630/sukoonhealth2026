/**
 * Copy and structure from "Sukoon _ Disorder Parent Page Content" (conditions master page).
 * Used as defaults when Strapi parent disorder is absent or partial.
 */

import conditionsBannerDesktop from "../images/disorders/conditions-banner-desktop.jpg";
import conditionsBannerMobile from "../images/disorders/conditions-banner-mobile.jpg";

/** Match GraphQL disorder node to a brief row title (handles minor title differences). */
export function findDisorderSlugForRow(rowTitle, disorderNodes) {
  if (!rowTitle || !Array.isArray(disorderNodes)) return null;
  const norm = (s) =>
    (s || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim()
      .replace(/[()'"]/g, "")
      .replace(/\bdysthymia\b/g, "")
      .trim();

  const n = norm(rowTitle);
  const exact = disorderNodes.find((d) => norm(d.title) === n);
  if (exact) return exact.slug;

  const loose = disorderNodes.find((d) => {
    const dt = norm(d.title);
    return dt === n || dt.includes(n) || n.includes(dt);
  });
  return loose?.slug || null;
}

export const CONDITIONS_SEO = {
  metaTitle: "Advanced Treatment of Mental Health Disorders at Sukoon",
  metaDescription:
    "Discover evidence-based treatment for mental health disorders like alcohol addiction, bipolar disorder & more at Sukoon across Gurgaon, Bangalore & Hyderabad.",
  keywords:
    "mental health disorders, psychological disorders, mental health conditions, Sukoon Health",
};

export const BANNER_DEFAULTS = {
  title: "Your Mental Health Care Is Our Priority",
  subTitle: "Our expert, evidence-based mental health care helps you recover and thrive.",
  /** Shown in FacilitiesHeaderCard description area (HTML) */
  descriptionHtml: ``,
};

/** Bundled via webpack — do not use public/static paths (404 on production). */
export const CONDITIONS_HERO_IMAGES = {
  desktop: conditionsBannerDesktop,
  mobile: conditionsBannerMobile,
};

/** Hero “Book Appointment” CTA target */
export const CONDITIONS_BOOK_APPOINTMENT_HREF =
  "https://patient.sukoonhealth.com/";

export const CONDITIONS_SECTION_DEFAULTS = {
  title: "Specialised Treatment for Mental Health Disorders",
  subtitle:
    "Discover our personalised treatment plans, ready to support your timely recovery",
};

/**
 * Order and copy from the brief; links resolved at runtime against GraphQL `allStrapiDisorder` by title.
 */
export const DEFAULT_CONDITION_ROWS = [
  {
    title: "Alcohol Addiction",
    description:
      "Alcohol addiction is an individual’s struggle where the body and mind crave alcohol despite the pain it causes to health, relationships, and dreams, yet recovery is possible with compassion and support.",
  },
  {
    title: "Antisocial Personality Disorder",
    description:
      "Antisocial Personality Disorder is marked by disregard for others, impulsivity, deceit, and lack of remorse, trapping hearts in isolation. Yet recovery paths exist with understanding support.",
  },
  {
    title: "Bipolar Disorder",
    description:
      "A mood disorder marked by extreme emotional shifts, including periods of severe depressive lows and manic or hypomanic highs that significantly alter energy, activity, and daily functioning.",
  },
  {
    title: "Borderline Personality Disorder",
    description:
      "A condition characterised by an ongoing pattern of varying moods, self-image, and behaviour. These symptoms often result in impulsive actions and severe difficulties in maintaining stable relationships.",
  },
  {
    title: "Claustrophobia",
    description:
      "A specific type of anxiety disorder involving an intense, irrational fear of enclosed or confined spaces, often triggering physical distress or panic attacks.",
  },
  {
    title: "Drug Addiction",
    description:
      "A complex substance use disorder marked by a compulsive drive to seek and use medications or illicit drugs, heavily impacting the brain's reward system and behaviour.",
  },
  {
    title: "Narcissistic Personality Disorder",
    description:
      "A psychological disorder involving a persistent pattern of grandiosity, a deep need for excessive attention and admiration, and a profound lack of empathy for others.",
  },
  {
    title: "Persistent Depressive Disorder",
    description:
      "A continuous, long-term form of depression where individuals experience a persistently low mood and other depressive symptoms for most of the day, lasting for at least two years.",
  },
  {
    title: "Schizophrenia",
    description:
      "A chronic and complex psychiatric disorder that fundamentally affects how a person thinks, feels, and interprets reality, often involving delusions or hallucinations.",
  },
  {
    title: "Seasonal Affective Disorder (SAD)",
    description:
      "A specific type of depression that is directly related to changes in seasons, typically beginning and ending at about the same times every year, most often during the fall and winter months.",
  },
  {
    title: "Social Anxiety Disorder",
    description:
      "A common mental health condition characterised by an intense, persistent fear of being watched, judged, or negatively evaluated by others in social or performance situations.",
  },
];

export const STATIC_CONTENT_BLOCK = {
  title: "Understanding and Managing Mental Health Disorders",
  paragraphs: [
    "No two mental health journeys are alike. Sukoon tailors care for you, from early interventions to managing serious mental health problems.",
    "Our psychiatrists and therapists collaborate, blending advanced practices with empathy in a safe, world-class setting. Seeking help is courageous. Reach out today.",
  ],
  ctaLabel: "Book appointment",
  ctaHref: CONDITIONS_BOOK_APPOINTMENT_HREF,
};

export const LOCATIONS_SECTION = {
  title: "Find Your Sukoon Near You",
  subtitle:
    "Each of our mental health facilities support your recovery with spaces that offer privacy, safety and unmatched comfort.",
};

export const AMENITIES_SECTION = {
  title: "Sukoon Amenities",
  body:
    "Explore our facilities and amenities designed for comfort, privacy, and clinical excellence.",
  ctaLabel: "View our Gurgaon centre",
  ctaHref: "/psychiatric-hospital-in-gurgaon/",
};

export const CONTACT_SECTION = {
  title: "We are here for you",
  subtitle: "Take the first step towards recovery today.",
};

export const VIDEOS_SECTION = {
  title: "Learn About Mental Health with Our Experts",
  subtitle:
    "We believe recovery begins with the right knowledge and compassion. Watch our experts talk about common mental health disorders and empower you with hope for your recovery journey.",
};

export const FAQ_SECTION = {
  title: "FAQ’s",
};

/**
 * FAQ entries for Strapi-style shape expected by `components/faq` (`attributes.title`, `attributes.answer` HTML).
 */
export const CONDITIONS_MASTER_FAQS = [
  {
    attributes: {
      title: "What is a mental disorder?",
      answer:
        "<p>Mental disorders, also known as psychological disorders, are conditions that affect a person’s thinking, emotions, mood, or behaviour. These mental health conditions can impact daily functioning, relationships, and overall well-being. They range from mild to severe and can vary from person to person.</p>",
    },
  },
  {
    attributes: {
      title: "What are the most common mental disorders?",
      answer:
        "<p>Some of the most common mental health disorders include:</p><ol><li>Anxiety disorders</li><li><a href='https://sukoonhealth.com/blog/interplay-of-depression-and-anxiety/'>Depression</a></li><li>Bipolar disorder</li><li>Obsessive-compulsive disorder (OCD)</li><li>Post-traumatic stress disorder (PTSD)</li><li>Schizophrenia</li></ol><p>These are part of the broader types of mental disorders seen across different age groups and life stages.</p>",
    },
  },
  {
    attributes: {
      title: "How do you know if you have a mental disorder?",
      answer:
          "<p>You may notice signs such as:</p><ol><li>Persistent sadness or anxiety</li><li>Changes in sleep or appetite</li><li>Difficulty concentrating</li><li>Withdrawal from people or activities</li><li>Sudden mood changes</li></ol><p>If these symptoms continue for weeks and affect daily life, it may indicate a mental health condition. A professional evaluation can help clarify this.</p>",
    },
  },
  {
    attributes: {
      title: "What causes mental disorders?",
      answer: `<p>Mental health disorders are usually not caused by a single factor. Most mental health conditions develop due to a combination of biological, psychological, and environmental influences that interact over time.</p>
<ol>
<li><strong>Genetics and family history</strong> — Some people may have a higher risk of developing mental disorders if there is a family history of similar conditions. This does not mean a person will definitely develop a disorder, but it can increase vulnerability.</li>
<li><strong>Brain chemistry and functioning</strong> — Imbalances in brain chemicals (neurotransmitters) that regulate mood, thinking, and behaviour can contribute to psychological disorders. Changes in how different parts of the brain communicate may also play a role.</li>
<li><strong>Life experiences (trauma and stress)</strong> — Difficult or overwhelming experiences such as loss, abuse, neglect, violence, or major life changes can impact emotional well-being. Long-term stress, especially without support, can increase the likelihood of developing common mental disorders like anxiety or depression.</li>
<li><strong>Environmental and social factors</strong> — Work pressure, financial stress, relationship challenges, <a href='https://sukoonhealth.com/blog/how-to-overcome-loneliness/'>social isolation</a>, or lack of support systems can affect mental health. Cultural expectations and societal pressures may also contribute to emotional strain.</li>
<li><strong>Lifestyle and physical health</strong> — Sleep disturbances, poor nutrition, substance use, and chronic medical conditions can influence mental health conditions and sometimes worsen symptoms.</li>
</ol>
<p>In most cases, these factors overlap. Understanding these causes helps guide the treatment of mental disorders in a more personalised and effective way.</p>`,
    },
  },
  {
    attributes: {
      title: "Can mental health conditions be cured?",
      answer:
        "<p>Some mental health conditions can be fully managed or resolved with the right support, while others may require ongoing care. The focus of treatment of mental disorders is often on recovery, stability, and improving quality of life rather than a “quick cure.”</p>",
    },
  },
  {
    attributes: {
      title: "What treatments are available for mental disorders?",
      answer: `<p>Treatment of mental disorders is personalised and depends on the individual’s symptoms, severity, and overall needs. It often includes a combination of approaches:</p>
<ol>
<li><strong>Psychotherapy (talk therapy)</strong> — such as <a href='https://sukoonhealth.com/blog/cbt-treatment-for-mental-health-in-india/'>CBT</a>, DBT, or trauma-focused therapy, to help individuals understand and manage their thoughts and emotions</li>
<li><strong>Medication</strong> — prescribed when needed to help regulate mood, anxiety, or other symptoms</li>
<li><strong>Lifestyle changes and stress management</strong> — including sleep regulation, nutrition, physical activity, and mindfulness practices</li>
<li><strong>Rehabilitation and support programs</strong> — structured care that supports recovery, routine-building, and long-term stability</li>
</ol>
<p><strong>A2R+ (Admission to Recovery Program)</strong> — A structured, in-depth care program designed for individuals who need closer support in a safe and therapeutic environment. It focuses on stabilisation, therapy, and gradual recovery.</p>
<p><strong>D2R (Daycare to Recovery Program)</strong> — A flexible, non-residential program where individuals receive intensive therapeutic support during the day while continuing to stay at home.</p>
<p>At <a href='https://sukoonhealth.com/'>Sukoon Health</a>, both A2R+ and D2R programs are designed to provide continuous, guided care tailored to different levels of need. These programs combine clinical expertise with a compassionate approach to support recovery.</p>
<p>In most cases, a combination approach is the most effective, ensuring that different aspects of mental health conditions are addressed together for better outcomes.</p>`,
    },
  },
  {
    attributes: {
      title: "How are mental disorders diagnosed?",
      answer: `<p>Mental health disorders are diagnosed through a careful and structured evaluation process that focuses on understanding the individual as a whole:</p>
<ol>
<li>Detailed clinical interviews — in-depth conversations to understand thoughts, emotions, behaviours, and personal history</li>
<li>Psychological assessments — standardised tools and questionnaires to evaluate specific symptoms and patterns</li>
<li>Understanding symptoms, duration, and impact on life — how long the symptoms have been present and how they affect daily functioning, relationships, and work</li>
</ol>
<p>There are no single lab tests to confirm psychological disorders. Instead, diagnosis is based on professional evaluation by trained mental health experts using established clinical guidelines.</p>
<p>In many cases, clinicians may also explore medical history, lifestyle factors, and any underlying physical health concerns to rule out other causes. The process is collaborative, meaning individuals are encouraged to openly share their experiences to ensure an accurate understanding.</p>
<p>At <a href='https://sukoonhealth.com/'>Sukoon Health</a>, the diagnostic approach is compassionate, confidential, and thorough. The focus is not just on identifying the condition but also on understanding the person behind it, so the treatment of mental health disorders can be tailored effectively to their unique needs.</p>`,
    },
  },
  {
    attributes: {
      title: "Do all psychological disorders require medication?",
      answer:
        "<p>No, not all psychological disorders require medication. Some mental health conditions can be effectively managed through therapy and lifestyle changes alone. Medication is recommended when symptoms are moderate to severe or need additional support.</p>",
    },
  },
  {
    attributes: {
      title: "Can mental disorders be treated without hospitalisation?",
      answer:
        "<p>Yes, many mental health disorders can be treated without hospitalisation. Most individuals receive care through outpatient services such as therapy sessions, counselling, and regular consultations. Hospitalisation is only considered in more difficult or emergencies.</p>",
    },
  },
  {
    attributes: {
      title: "Is online consultation available for mental disorders treatment?",
      answer:
        "<p>Yes, online consultations are widely available for the treatment of mental disorders. They offer a convenient and private way to access professional help, especially for those who may find it difficult to visit in person.</p>",
    },
  },
];
