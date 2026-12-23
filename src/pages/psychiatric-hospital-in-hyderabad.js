// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";
import OtherLayout from "../layouts/otherLayout";
import HyderabadPageComponent from "../components/facilityPage/hyderabad";
import { Seo } from "../components/SEO";

const HyderabadPage = () => {
  return (
    <OtherLayout>
      <HyderabadPageComponent />
    </OtherLayout>
  );
};

export default HyderabadPage;

export const Head = (props) => {
  // Normalize URLs for comparison (remove trailing slashes, convert to lowercase)
  const normalizeUrl = (url) => {
    if (!url) return "";
    return url
      .toLowerCase()
      .replace(/^https?:\/\/(www\.)?sukoonhealth\.com/i, "https://www.sukoonhealth.com")
      .replace(/\/+$/, "");
  };

  const targetUrl = "https://www.sukoonhealth.com/psychiatric-hospital-in-hyderabad";
  const normalizedTarget = normalizeUrl(targetUrl);

  // Filter SEO data with flexible URL matching
  let seoData = props.data.allStrapiSeo.nodes.filter((item) => {
    if (!item.url) return false;
    const normalizedItemUrl = normalizeUrl(item.url);
    return normalizedItemUrl === normalizedTarget;
  });

  // If no exact match, try matching by pathname only
  if (seoData.length === 0) {
    seoData = props.data.allStrapiSeo.nodes.filter((item) => {
      if (!item.url) return false;
      try {
        const itemUrl = new URL(item.url);
        return itemUrl.pathname === "/psychiatric-hospital-in-hyderabad/" || 
               itemUrl.pathname === "/psychiatric-hospital-in-hyderabad";
      } catch {
        return item.url.includes("psychiatric-hospital-in-hyderabad");
      }
    });
  }

  let pageSeo = seoData.length ? seoData[0] : {};

  // Debug logging (only in development)
  if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
    console.log("SEO Data from Strapi:", {
      allSeoUrls: props.data.allStrapiSeo.nodes.map(n => n.url),
      matchedSeo: pageSeo,
      targetUrl: targetUrl
    });
  }

  return (
    <>
      <Seo
        title={pageSeo?.title || "Sukoon Psychiatric Center - Hyderabad"}
        description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
        siteUrl={
          pageSeo?.url ||
          "https://www.sukoonhealth.com/psychiatric-hospital-in-hyderabad/"
        }
        image={
          pageSeo?.seo?.metaImage?.url ||
          "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp"
        }
        keywords={pageSeo?.seo?.keywords || "Sukoon Health"}
        seoTitle={pageSeo?.seo?.metaTitle || pageSeo?.title || "Sukoon Psychiatric Center - Hyderabad"}
      />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalBusiness",
          "@id":
            "https://www.sukoonhealth.com/psychiatrist-hyderabad/#medicalbusiness",
          name: "Sukoon Psychiatry Centre – Psychiatrist in Hyderabad",
          url: "https://www.sukoonhealth.com/psychiatrist-hyderabad/",
          logo: "https://res.cloudinary.com/dzywgesd7/image/upload/v1719917813/sukoon_logo_dark_1_9cc0d65be8.png",
          image:
            "https://www.sukoonhealth.com/static/hyderabad-hero-94cf35a8df4045462e2f3ddaba8acb9e.jpg",
          description:
            "Sukoon Health is now in Hyderabad. Get expert mental healthcare from experienced psychiatrists - personalised to your needs.",
          telephone: "+91-8448156500",
          email: "admissions@sukoonhealth.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Plot No. 14, Road No. 2, Banjara Hills",
            addressLocality: "Hyderabad",
            addressRegion: "Telangana",
            postalCode: "500034",
            addressCountry: "IN",
          },
          areaServed: {
            "@type": "City",
            name: "Hyderabad",
          },
          sameAs: [
            "https://www.facebook.com/sukoonhealth",
            "https://www.instagram.com/sukoonhealth",
            "https://www.linkedin.com/company/sukoon-health/",
          ],
          parentOrganization: {
            "@id": "https://www.sukoonhealth.com/#medicalbusiness",
          },
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.sukoonhealth.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Psychiatrist in Hyderabad",
              item: "https://www.sukoonhealth.com/psychiatrist-hyderabad/",
            },
          ],
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
  {
    "@type": "Question",
    "name": "Can you recommend the best hospital for mental disorders in Hyderabad?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Choosing the right hospital is an important decision, and we want to make it easier for you. Look for NABH accreditation, a multidisciplinary clinical team, a structured care model, and transparent outcomes. Sukoon Health meets all four, offering acute inpatient psychiatry, outpatient consultation, and 24/7 emergency response through MERA Sukoon. If symptoms are affecting sleep, work, or daily functioning, a psychiatric evaluation is the right first step."
    }
  },
  {
    "@type": "Question",
    "name": "What should I expect during my first psychiatric consultation in Hyderabad?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Walking into your first consultation can feel uncertain, and that is completely understandable. At Sukoon Health, your first session lasts 45 to 60 minutes. A consultant psychiatrist will ask about your symptoms, sleep, appetite, medication history, and family context at a pace that feels comfortable. Psychometric and diagnostic testing may follow, carried out by RCI-recognised clinical psychologists. Families can join part of the session with your consent.\n\nYou leave with a clear diagnosis, a treatment plan, and your next appointment confirmed. Book a consultation here."
    }
  },
  {
    "@type": "Question",
    "name": "What is the difference between inpatient and outpatient mental health care in Hyderabad?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Outpatient care suits people who are stable, safe at home, and able to keep appointments. It involves regular psychiatrist reviews and psychotherapy while daily life continues. Outpatient mental health care in Hyderabad runs from a dedicated OPD wing at our psychiatric hospital in Hyderabad, with video consultations available.\n\nInpatient care suits people in or near a crisis, where safety, sleep, eating or reality testing have broken down. Acute psychiatric care at our psychiatric hospital in Hyderabad provides 24/7 monitoring, psychiatric intensive care capability, daily consultant review and medication stabilisation under the A2R+ model. Most people then step back down into outpatient follow-up. For families who cannot travel, at-home psychiatric care is a third option."
    }
  },
  {
    "@type": "Question",
    "name": "Is Sukoon's Hyderabad centre a psychiatric rehabilitation centre?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Families searching for a psychiatric rehabilitation centre in Hyderabad are often looking for structured, longer-term residential recovery and it's worth being clear about what our Hyderabad centre is and isn't. Sukoon's psychiatric hospital in Hyderabad provides acute inpatient psychiatric care: crisis stabilisation, medication management and structured therapy under the A2R+ model, typically over 12 to 14 days.\n\nDedicated residential rehabilitation for post-acute psychiatric recovery and for addiction, under our D2R+ (Detox to Relapse-Free) model currently runs at Sukoon's Recovery Centre in Chhatarpur, Delhi. A person stabilised at our psychiatric hospital in Hyderabad who needs longer rehabilitation would typically continue their care there. Speak to our team about what's right for your situation: MERA Sukoon, +91 84481 56500.\n\nIf you're exploring outpatient support in the meantime, you can also read about drug de-addiction and alcohol de-addiction support available through our Hyderabad centre."
    }
  },
  {
    "@type": "Question",
    "name": "Where can I find rTMS treatment in Hyderabad?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "rTMS treatment in Hyderabad is available at Sukoon Health's psychiatric hospital in Hyderabad, through the outpatient wing. rTMS, or Repetitive Transcranial Magnetic Stimulation, is a drug-free, non-invasive therapy using focused magnetic pulses. There is no anaesthesia, no sedation and no downtime, and you remain awake throughout.\n\nSukoon Health has safely delivered over 1,000 rTMS therapies. It is most often used for treatment-resistant depression, anxiety and OCD. It is not suitable for people with metal implants near the head, or conditions such as epilepsy. A consultant psychiatrist assesses suitability first. Read more about rTMS treatment at Sukoon Health or our full guide to rTMS in India."
    }
  },
  {
    "@type": "Question",
    "name": "Which clinics in Hyderabad have specialists in adult ADHD or depression?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Adult ADHD is often identified late, after years of being misunderstood or mislabelled, and you are not alone in seeking answers. Sukoon Health offers structured psychometric assessment for ADHD alongside treatment for depression, including treatment-resistant cases. Where depression has not responded to two or more medications, rTMS is available as an evidence-based next step. Browse conditions we treat to learn more."
    }
  },
  {
    "@type": "Question",
    "name": "Does Sukoon Health have a child mental health centre in Hyderabad?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Our psychiatric hospital in Hyderabad includes outpatient evaluation and consultation for children and adolescents, led by consultant psychiatrists and clinical psychologists experienced in working with younger patients and their families. Assessment covers behavioural, developmental and emotional concerns, and every session involves the family as a partner, not a bystander.\n\nWe are here with you. If your child needs more intensive support, our team will walk you through every option and make sure you always know the next step. Call MERA Sukoon on +91 84481 56500 to speak with someone directly."
    }
  },
  {
    "@type": "Question",
    "name": "Can you recommend female psychiatrists in Hyderabad with strong patient reviews?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Feeling safe with your psychiatrist is important. Sukoon Health's Hyderabad team includes female consultant psychiatrists alongside female clinical psychologists and therapists, within a facility that offers a dedicated female-only residential wing.\n\nYou can view profiles, qualifications and years of experience for the full Hyderabad team on the Experts page, and request a specific consultant when booking an appointment."
    }
  },
  {
    "@type": "Question",
    "name": "What qualifications should I look for when selecting a psychiatrist in Hyderabad?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Selecting the right psychiatrist is an important decision, and knowing what to look for can make it easier. Look for an MD in Psychiatry or DNB (Psychiatry) from a recognised institution, current state medical council registration, and relevant clinical experience. Where a psychiatrist holds international qualifications such as MRCPsych (UK), this reflects additional advanced training beyond standard requirements.\n\nIt also helps to confirm whether the psychiatrist works within a multidisciplinary team and whether inpatient care is available if outpatient support is not sufficient for your needs. Sukoon Health’s clinical leadership includes Dr Satish Ramaiah, Executive Director of Psychiatry Services, who holds MRCPsych (UK). See the full team and their credentials."
    }
  },
  {
    "@type": "Question",
    "name": "Which facilities in Hyderabad offer comprehensive dementia or geriatric mental health care?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Supporting a family member with dementia takes patience, care, and the right clinical team by your side. Sukoon Health’s geriatric psychiatry service covers dementia, delirium, late-onset depression, and behavioural symptoms, supported by cognitive assessment, medication review, daily physiotherapy, and structured family psychoeducation.\n\nOur geriatric-friendly facility offers 24/7 nursing support, and for individuals who need priority care from home, a home-based care programme is also available."
    }
  }
],
        })}
      </script>
    </>
  );
};

export const query = graphql`
  query MyHyderabadHospitalQuery {
    allStrapiSeo {
      nodes {
        title
        url
        seo {
          metaTitle
          metaDescription
          keywords
          metaImage {
            url
          }
          metaViewport
        }
      }
    }
  }
`;

