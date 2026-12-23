import React from "react";
import {
  BannerContentData,
  BannerResponsiveBg,
  BannerSectionInnerSection,
  BannerSectionNotesItem,
  BannerSectionNotesWrapper,
  BannerSectionWrapper,
} from "./bannerSectionStyle";

import { OutlineButton } from "../button";

import ResponsiveImageOpt from "../../../static/responsiveHeader_opt.webp";
import SukoonLogoImg from "../../images/homePage/mbllogo.svg";
import { createCloudinaryImage } from "../../utils/imageHelper";
import { trackCtaClick } from "../../utils/ctaTracking";

const notesList = [
  { title: "85K+", label: "People Treated" },
  { title: "NABH", label: "Accredited" },
  { title: "4.8", label: "Rating" },
  { title: "ET Healthcare", label: "Awardee" },
];

const HERO_BOOK_URL = "http://patient.sukoonhealth.com/";

export default function BannerSection() {
  const lastTrackTsRef = React.useRef(0);
  // Convert imported images to Cloudinary URLs
  const ResponsiveImageOptUrl = createCloudinaryImage(ResponsiveImageOpt, "../../../static/responsiveHeader_opt.webp");
  const SukoonLogoImgUrl = createCloudinaryImage(SukoonLogoImg, "../../images/homePage/mbllogo.svg");

  // const [isBannerLoaded, setIsBannerLoaded] = useState(false);
  const handleClick = React.useCallback(() => {
    const now = Date.now();
    // pointerdown + click can both fire; suppress duplicates in a short window.
    if (now - lastTrackTsRef.current < 300) return;
    lastTrackTsRef.current = now;
    trackCtaClick({
      ctaName: "Book Appointment",
      /* Many GTM tags key off the same value as Experts; real placement is cta_placement_detail. */
      ctaLocation: "experts_section",
      destination: HERO_BOOK_URL,
      cta_placement_detail: "home_banner",
    });
  }, []);

  // const handleBannerLoad = () => {
  //   setIsBannerLoaded(true);
  // };

  return (
    <BannerSectionWrapper>
      <BannerSectionInnerSection>
        <BannerResponsiveBg>
          <img
            alt="banner_image"
            src={ResponsiveImageOptUrl}
            className="mbl-home-page-logo"
            // loading="lazy"
            fetchpriority="high"
            // onLoad={handleBannerLoad}
          />
        </BannerResponsiveBg>
        {/* {isBannerLoaded && ( */}
        <BannerContentData>
          <img
            fetchpriority="high"
            className="mbl-home-page-logo"
            style={{ height: "40px" }}
            src={SukoonLogoImgUrl}
          />
          {/* <h1>India&apos;s &#35;1 mental health hospital chain</h1> */}
          <h1>Building the future of Mental Healthcare in India</h1>
          <h2>Inpatient Psychiatric Hospitals &amp; Addiction Rehabilitation Centre</h2>
          <p>A team of experienced mental health experts, working together to understand, support, and guide your recovery.</p>
          <a
            href={HERO_BOOK_URL}
            target="_blank"
            rel="canonical"
            onPointerDown={handleClick}
            onClick={handleClick}
            id="appoinmentBookModal"
            className="appoinmentBookModal"
          >
            <OutlineButton
              name="Connect With Us"
              id="appoinmentBookModal"
              className="appoinmentBookModal"
              type="submit"
            />
          </a>
          <BannerSectionNotesWrapper>
            {notesList.map((note) => (
              <li key={note.title}>
                <BannerSectionNotesItem fontFamily="bold">
                  {note.title}
                </BannerSectionNotesItem>
                <BannerSectionNotesItem>{note.label}</BannerSectionNotesItem>
              </li>
            ))}
          </BannerSectionNotesWrapper>
        </BannerContentData>
        {/* )} */}
      </BannerSectionInnerSection>
    </BannerSectionWrapper>
  );
}
