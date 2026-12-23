import React from "react";
import DisorderBannerSection from "../disorderPageBanner/disorderBanner";
import Experts from "../experts";
import { SingleSectionWrapper } from "../../styles/homePageStyle";
import OurTestiMonial from "../ourTestimonials";
import Faq from "../faq";
import DoctorsTestimonials from "../doctorsTestimonials";
import { AddictionSymptoms } from "../addictionSymptoms";
import DailyRoutineComponent from "../../components/dailyRoutine";
import { TreatmentMainWrapper } from "./disorderMainLayoutStyle";
import HowWeSupport from "../howWeSupport";
import D2RUnique from "../d2rUnique";
import Centres from "../../components/homeV22/Centres";
import DisorderLocationMapSection from "../disorderLocationMapSection";
import KnowledgeHubSection from "../knowledgeHubSection";
import {
  getZoneByComponent as getComponentByType,
  getYoutubeEmbedUrl,
  getStrapiMediaUrl,
  resolveStrapiMediaUrl,
} from "../../utils/strapiDisorderZones";
import { getMapEmbedSrcForLocationSlug } from "../../utils/disorderLocationMapEmbed";
import { trackLearnMoreClick } from "../../utils/ctaTracking";

const STRAPI_API_BASE =
  process.env.GATSBY_STRAPI_API_URL || "https://api.sukoonhealth.com";
const mediaUrl = (m) => getStrapiMediaUrl(m, STRAPI_API_BASE);
const anyMediaUrl = (pathOrMedia) =>
  (typeof pathOrMedia === "string" && pathOrMedia
    ? resolveStrapiMediaUrl(pathOrMedia, STRAPI_API_BASE)
    : null) || mediaUrl(pathOrMedia);

/** Shrink Cloudinary delivery for mobile LCP without changing non-Cloudinary URLs. */
const optimizeMobileBannerUrl = (url) => {
  if (!url || typeof url !== "string") return url;
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return url;
  }
  if (/\/upload\/[^/]*f_auto/.test(url)) return url;
  return url.replace(
    "/upload/",
    "/upload/f_auto,q_auto:eco,w_750,c_limit/"
  );
};

// Helper function to extract text from Strapi rich text blocks
const extractTextFromRichText = (richTextArray) => {
  if (!richTextArray || !Array.isArray(richTextArray)) return "";
  return richTextArray
    .map((block) => {
      if (block.children) {
        return block.children.map((child) => child.text || "").join("");
      }
      return "";
    })
    .join(" ");
};

// Helper to preserve line breaks between rich text blocks as <br/>
const extractTextWithLineBreaks = (richTextArray) => {
  if (!richTextArray || !Array.isArray(richTextArray)) return "";
  return richTextArray
    .map((block) => {
      if (block.children) {
        return block.children
          .map((child) => {
            const text = child.text || "";
            if (!text) return "";

            let wrapped = text;
            if (child.bold) {
              wrapped = `<strong>${wrapped}</strong>`;
            }
            if (child.italic) {
              wrapped = `<em>${wrapped}</em>`;
            }
            if (child.underline) {
              wrapped = `<u>${wrapped}</u>`;
            }

            return wrapped;
          })
          .join("");
      }
      return "";
    })
    .filter(Boolean)
    .join("<br/>");
};

// Helper function to extract list items from Strapi rich text blocks
const extractListFromRichText = (richTextArray) => {
  if (!richTextArray || !Array.isArray(richTextArray)) return [];
  const listItems = [];
  richTextArray.forEach((block) => {
    if (block.type === "list" && block.children) {
      block.children.forEach((listItem) => {
        if (listItem.type === "list-item" && listItem.children) {
          const text = listItem.children.map((child) => child.text || "").join("");
          if (text) listItems.push(text);
        }
      });
    } else if (block.type === "paragraph" && block.children) {
      const text = block.children.map((child) => child.text || "").join("");
      if (text) listItems.push(text);
    }
  });
  return listItems;
};

// Transform Strapi disorder data to the format expected by child components
const transformStrapiData = (disorderData, disorderSlug, disorderLocations, disorderRecord) => {
  if (!disorderData || !Array.isArray(disorderData)) return null;

  const bannerData = getComponentByType(disorderData, "disorder.disorder-banner");
  const conditionsData = getComponentByType(disorderData, "disorder.disorder-conditions");
  const symptomsData = getComponentByType(disorderData, "disorder.symptoms");
  const videosData = getComponentByType(disorderData, "disorder.disorder-videos");
  const staticContentData = getComponentByType(disorderData, "disorder.disorder-static-content");
  const stepsData = getComponentByType(disorderData, "disorder.disorder-steps");
  const supportData = getComponentByType(disorderData, "disorder.disorder-support");
  const amenitiesData = getComponentByType(disorderData, "disorder.disorder-amenities");
  const uniqueData = getComponentByType(disorderData, "disorder.disorder-unique");
  const contactData = getComponentByType(disorderData, "disorder.disorder-contact");
  const testimonialData = getComponentByType(disorderData, "disorder.disorder-testimonial");
  const faqData = getComponentByType(disorderData, "disorder.disorder-faqs");
  const expertsData = getComponentByType(disorderData, "disorder.disorder-experts");

  // Transform symptoms cards
  const transformedSymptoms = symptomsData?.cards?.map((card) => ({
    title: card.title,
    // Use HTML with <br/> to preserve line breaks from rich text
    description: extractTextWithLineBreaks(card.description),
    image: mediaUrl(card.icon) || mediaUrl(card.image) || null,
  })) || [];

  const transformedConditions =
    conditionsData?.conditions?.map((item) => ({
      title: item.title || "",
      description: item.description || "",
      image: null,
    })) || [];

  const transformedVideos =
    videosData?.videos?.map((video) => ({
      title: video.title || "",
      description: video.description || "",
      embedUrl: getYoutubeEmbedUrl(video.videoUrl),
      thumbnail: mediaUrl(video.thumbnail) || null,
    })) || [];

  // Transform daily routine steps
  const transformedSteps = stepsData?.steps?.map((step, index) => ({
    title: step.title,
    subtitle: step.subtitle,
    description: extractTextFromRichText(step.description),
    lineImage: null, // Will use default from component
    cusWidth: "27.5%",
  })) || [];

  // Transform testimonials - format to match OurTestmonialCard component
  const transformedTestimonials = testimonialData?.testimonials?.map((testimonial) => ({
    title: testimonial.title || "",
    headLetter: testimonial.title ? testimonial.title.charAt(0).toUpperCase() : "",
    content: extractTextFromRichText(testimonial.description) || "",
    designation: testimonial.subtitle || "",
    communityName: "",
    image: mediaUrl(testimonial.image) || null,
    video: mediaUrl(testimonial.video) || null,
  })) || [];

  // Transform FAQs - format to match expected {attributes: {title, answer}} structure
  // Note: answer can be either a raw HTML string or a rich text array from Strapi
  const transformedFaqs = faqData?.faqs?.map((faq) => {
    let answerText = "";
    if (typeof faq.answer === "string") {
      answerText = faq.answer;
    } else if (Array.isArray(faq.answer)) {
      answerText = extractTextFromRichText(faq.answer);
    } else if (typeof faq.description === "string") {
      answerText = faq.description;
    } else if (Array.isArray(faq.description)) {
      answerText = extractTextFromRichText(faq.description);
    }
    
    return {
      attributes: {
        title: faq.question || faq.title || "",
        answer: answerText,
      }
    };
  }) || [];

  // Transform D2R Unique cards
  const transformedUniques = uniqueData?.uniques?.map((unique) => ({
    title: unique.title || "",
    description: extractTextFromRichText(unique.description) || "",
    altText: unique.title || "",
    icon: mediaUrl(unique.icon) || null,
    image: mediaUrl(unique.image) || null,
    mobileImage:
      anyMediaUrl(unique.image?.formats?.thumbnail?.url) ||
      mediaUrl(unique.image) ||
      null,
  })) || [];

  const transformedAmenities =
    amenitiesData?.amenities?.map((amenity) => ({
      title: amenity.title || "",
      description:
        extractTextFromRichText(amenity.description) || amenity.subtitle || "",
      altText: amenity.title || "",
      icon: mediaUrl(amenity.icon) || null,
      image: mediaUrl(amenity.image) || null,
      mobileImage:
        anyMediaUrl(amenity.image?.formats?.thumbnail?.url) ||
        mediaUrl(amenity.image) ||
        null,
    })) || [];

  // Transform support cards - split into top row (first 2) and bottom row (rest)
  const transformedSupportCards = supportData?.cards?.map((card, index) => ({
    sl_no: index + 1,
    title: card.title || "",
    description: card.subtitle || "",
    list: extractListFromRichText(card.description) || [],
  })) || [];
  
  const topRowCards = transformedSupportCards.slice(0, 2);
  const bottomRowCards = transformedSupportCards.slice(2);

  return {
    banner: {
      bannerImageDesktop: mediaUrl(bannerData?.imageDesktop) || null,
      bannerImageTab:
        mediaUrl(bannerData?.imageTab) ||
        mediaUrl(bannerData?.imageDesktop) ||
        null,
      bannerImageMobile: optimizeMobileBannerUrl(
        mediaUrl(bannerData?.imageMobile) || null
      ),
      title: bannerData?.title || "",
      subTitle: bannerData?.subtitle || "",
      doctorImage: mediaUrl(bannerData?.doctorImage) || null,
      doctorName: bannerData?.doctorName || "",
      doctorPage: bannerData?.doctorPageLink || "#",
      doctorSpeciality: bannerData?.doctorCaption || "",
      headerBannerSupportNote: bannerData?.headerBannerSupportNote || "",
    },
    locations: (disorderLocations || [])
      .filter((loc) => loc && (loc.title || loc.slug))
      .map((loc) => ({
        name: loc.title || loc.slug,
        location: loc.title || loc.slug,
        description:
          extractTextFromRichText(loc.description) || loc.description || "",
        imagePath: mediaUrl(loc.image) || null,
        responsiveImagePath:
          mediaUrl(loc.mobile_image) || mediaUrl(loc.image) || null,
        path: `/disorders/${disorderSlug}/${loc.slug || "location-page"}`,
        mapLocation: "",
      })),
    symptoms: {
      array: transformedConditions.length ? transformedConditions : transformedSymptoms,
      title: conditionsData?.title || symptomsData?.title || "",
      mainTitle: symptomsData?.mainTitle || null,
      mainSubTitle: symptomsData?.mainSubTitle || null,
      mainSubTitleBottom: symptomsData?.mainSubTitleBottom || null,
    },
    videos: {
      title: videosData?.title || "",
      subtitle: videosData?.subtitle || "",
      items: transformedVideos.filter((item) => item.embedUrl),
    },
    dailyRoutine: stepsData ? {
      title: stepsData?.title || "",
      subtitle: stepsData?.subtitle || "",
      array: transformedSteps,
    } : null,
    howWeSupport: {
      title: staticContentData?.title || supportData?.title || "",
      subtitle: supportData?.subtitle || "",
      description:
        extractTextFromRichText(staticContentData?.description) ||
        extractTextFromRichText(supportData?.description),
      TopRowData: topRowCards,
      BottomRowData: bottomRowCards,
    },
    d2rUnique: {
      title: amenitiesData?.title || uniqueData?.title || "",
      uniques: transformedAmenities.length ? transformedAmenities : transformedUniques,
    },
    expertsSubtitle: expertsData?.subtitle || "",
    // Prefer new rich text field if present, fall back to old
    expertsH3Subtitle: expertsData?.h3Subtitle_rich || expertsData?.h3Subtitle || "",
    // List of selected doctors (team members) for this disorder/location, by slug
    expertsSelectedDoctorSlugs: (() => {
      const raw = expertsData?.team_members?.data ?? expertsData?.team_members;
      if (!Array.isArray(raw)) return [];
      return raw
        .map((member) => member?.attributes?.Slug ?? member?.Slug)
        .filter(Boolean);
    })(),
    ourTestimonial: {
      title: testimonialData?.title || "",
      subTitle: testimonialData?.subtitle || "",
      array: transformedTestimonials,
    },
    faqArray: transformedFaqs,
    doctorTestimonialSubTitle: "A testament to our holistic mental health treatments",
    locationSectionTitle: disorderRecord?.locationSectionTitle || disorderRecord?.attributes?.locationSectionTitle || "",
    locationSectionSubtitle: disorderRecord?.locationSectionSubtitle || disorderRecord?.attributes?.locationSectionSubtitle || "",
    learnMoreLabel: disorderRecord?.learnMoreLabel || disorderRecord?.attributes?.learnMoreLabel || "Learn More",
    learnMoreUrl:
      staticContentData?.buttonLink ||
      disorderRecord?.learnMoreUrl ||
      disorderRecord?.attributes?.learnMoreUrl ||
      "https://sukoonhealth.com/static/d2r-3715cd497a8450dd5e84390c1a4ea61d.pdf",
    contact: {
      title: contactData?.title || "We are here for you",
      description:
        contactData?.description ||
        "Take the first step towards recovery today.",
      buttonLabel: contactData?.buttonLabel || "",
      buttonLink: contactData?.buttonLink || "",
    },
  };
};

export const DisorderComp = ({
  params,
  disorderData,
  disorderLocations,
  slug,
  loading,
  hideLocations,
  disorderRecord,
  /** Set on nested /disorders/{disorder}/{location}/ pages */
  locationPageSlug,
  /** Optional Strapi override (full Google Maps embed URL) */
  locationMapEmbedUrl,
  /** Disorder location page: optional CMS-driven blog cards */
  knowledgeHubTitle = "Knowledge Hub",
  knowledgeHubBlogs = [],
}) => {
  // Extract the treatment slug from params or use the slug from context
  const disorderSlug = slug || params?.disorder || "";
  const [showRestOfComponents, setShowRestOfComponents] = React.useState(true);

  // Transform Strapi data to the format expected by child components
  const currentDisorderData = transformStrapiData(disorderData, disorderSlug, disorderLocations, disorderRecord);

  const lastLearnMoreTrackTsRef = React.useRef(0);
  const handleLearnMoreClick = React.useCallback(() => {
    const now = Date.now();
    if (now - lastLearnMoreTrackTsRef.current < 300) return;
    lastLearnMoreTrackTsRef.current = now;
    trackLearnMoreClick({
      ctaLocation: hideLocations ? "condition_location_page" : "condition_parent_page",
      destination: currentDisorderData?.learnMoreUrl || "",
    });
  }, [currentDisorderData?.learnMoreUrl, hideLocations]);

  // Keep below-fold content in the SSR/SSG HTML for SEO. Scroll listener is
  // retained only as a no-op safety net if state is ever reset.
  React.useEffect(() => {
    if (showRestOfComponents) return undefined;
    const handleScroll = () => {
      const threshold = 500;
      if (window.scrollY > threshold) {
        setShowRestOfComponents(true);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [showRestOfComponents]);
  
  // Show loading state
  if (loading) {
    return (
      <div style={{ padding: "4rem", textAlign: "center" }}>
        <p>Loading...</p>
      </div>
    );
  }
  
  // If no data available, show a message
  if (!currentDisorderData) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>Disorder information not available</h2>
        <p>Please check back later or contact us for more information.</p>
      </div>
    );
  }

  const resolvedLocationMapSrc =
    hideLocations &&
    (locationMapEmbedUrl ||
      (locationPageSlug ? getMapEmbedSrcForLocationSlug(locationPageSlug) : null));

  return (
    <>
      <DisorderBannerSection
        bannerImageDesktop={currentDisorderData.banner.bannerImageDesktop}
        bannerImageTab={currentDisorderData.banner.bannerImageTab}
        bannerImageMobile={currentDisorderData.banner.bannerImageMobile}
        title={currentDisorderData.banner.title}
        subTitle={currentDisorderData.banner.subTitle}
        doctorImage={currentDisorderData.banner.doctorImage}
        doctorName={currentDisorderData.banner.doctorName}
        doctorPage={currentDisorderData.banner.doctorPage}
        doctorSpeciality={currentDisorderData.banner.doctorSpeciality}
        headerBannerSupportNote={currentDisorderData.banner.headerBannerSupportNote}
        disorderPage={true}
      />
      <AddictionSymptoms
        treatmentArray={currentDisorderData.symptoms.array}
        disorderPage={true}
        title={currentDisorderData.symptoms.title}
        mainTitle={currentDisorderData.symptoms.mainTitle}
        mainSubTitle={currentDisorderData.symptoms.mainSubTitle}
        mainSubTitleBottom={currentDisorderData.symptoms.mainSubTitleBottom}
      />
      {currentDisorderData.videos.items.length > 0 && (
        <SingleSectionWrapper responsiveMargin="0" margin="1rem 0">
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1rem" }}>
            <h2>{currentDisorderData.videos.title}</h2>
            {currentDisorderData.videos.subtitle && (
              <p>{currentDisorderData.videos.subtitle}</p>
            )}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "16px",
              }}
            >
              {currentDisorderData.videos.items.slice(0, 6).map((video) => (
                <div key={`${video.title}-${video.embedUrl}`}>
                  <iframe
                    title={video.title || "Disorder video"}
                    src={video.embedUrl}
                    width="100%"
                    height="220"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ border: 0, borderRadius: "10px" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </SingleSectionWrapper>
      )}
      {showRestOfComponents && (
        <>
          {currentDisorderData.dailyRoutine && (
            <TreatmentMainWrapper disorderPage={true}>
              <DailyRoutineComponent
                routineData={currentDisorderData.dailyRoutine.array}
                activeStep={1}
                treatmentPage
                disorderPage={true}
                customTitle={currentDisorderData.dailyRoutine.title}
                customSubtitle={currentDisorderData.dailyRoutine.subtitle}
              />
            </TreatmentMainWrapper>
          )}
          <SingleSectionWrapper responsiveMargin="0" margin="0">
            <HowWeSupport
              disorderPage={true}
              TopRowData={currentDisorderData.howWeSupport.TopRowData}
              BottomRowData={currentDisorderData.howWeSupport.BottomRowData}
              title={currentDisorderData.howWeSupport.title}
              subtitle={currentDisorderData.howWeSupport.subtitle}
              description={currentDisorderData.howWeSupport.description}
              learnMoreUrl={currentDisorderData.learnMoreUrl}
              onLearnMoreClick={handleLearnMoreClick}
            />
          </SingleSectionWrapper>
          <SingleSectionWrapper responsiveMargin="0" margin="0">
            <D2RUnique
              disorderPage={true}
              parentSlug={disorderSlug}
              title={currentDisorderData.d2rUnique.title}
              uniquesData={currentDisorderData.d2rUnique.uniques}
            />
          </SingleSectionWrapper>
          <Experts
            subTitle={currentDisorderData.expertsSubtitle}
            newHomePage
            disorderSlug={disorderSlug}
            h3Subtitle={currentDisorderData.expertsH3Subtitle}
            disorderPage={true}
            selectedDoctorSlugs={currentDisorderData.expertsSelectedDoctorSlugs}
          />
          {!hideLocations && (
            <div className="sk-home">
              <Centres locations={currentDisorderData.locations} />
            </div>
          )}
          <SingleSectionWrapper
            midResponsive="0"
            responsiveMargin="1.5rem 0 0.5rem 0"
            margin="0"
          >
            <OurTestiMonial
              disorderPage={true}
              disorderTestimonialsArr={currentDisorderData.ourTestimonial.array}
              disorderPageTitle={currentDisorderData.ourTestimonial.title}
              disorderPageSubTitle={currentDisorderData.ourTestimonial.subTitle}
            />
          </SingleSectionWrapper>
          <SingleSectionWrapper
            responsiveMargin="0rem 0 0rem 0"
            midResponsive="0"
            margin="1rem 0 0 0"
          >
            <Faq
              faqArrayProp={currentDisorderData.faqArray}
              disorderPage={true}
            />
          </SingleSectionWrapper>
          {knowledgeHubBlogs?.length > 0 ? (
            <KnowledgeHubSection
              title={knowledgeHubTitle}
              blogs={knowledgeHubBlogs}
            />
          ) : null}
          <SingleSectionWrapper
            midResponsive="0"
            margin="0rem 0 2.875rem 0"
            responsiveMargin="1.5rem 0 0.5rem 0"
          >
            <DoctorsTestimonials
              disorderPage={true}
              disorderTestimonialSubTitle={
                currentDisorderData.doctorTestimonialSubTitle
              }
            />
          </SingleSectionWrapper>
          {resolvedLocationMapSrc ? (
            <DisorderLocationMapSection mapEmbedSrc={resolvedLocationMapSrc} />
          ) : null}
        </>
      )}
    </>
  );
};
