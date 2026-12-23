import React from "react";
import {
  BannerContentData,
  BannerResponsiveBg,
  BannerSectionInnerSection,
  BannerSectionWrapper,
  BannerDoctorFlexWrapper,
  DoctorFlexWrapper,
  DoctorImage,
  DoctorContent,
  BannerSupportFlexWrapper,
} from "./disorderBannerStyles";

import ResponsiveImageOpt from "../../images/disorders/disorder-mobile-banner.webp";
import SukoonLogoImg from "../../images/homePage/mbllogo.svg";
import DisorderSupportBannerIcon from "../../images/disorders/banner-support-icon.png";
import { trackCtaClick } from "../../utils/ctaTracking";

export default function DisorderBannerSection({
  bannerImageDesktop,
  bannerImageTab,
  bannerImageMobile,
  title,
  subTitle,
  doctorImage,
  doctorName,
  doctorPage,
  doctorSpeciality,
  headerBannerSupportNote,
  disorderPage,
}) {
  // const [isBannerLoaded, setIsBannerLoaded] = useState(false);
  // const handleClick = React.useCallback(() => {
  //   if (window) {
  //     window.open("https://patient.sukoonhealth.com/", "_blank");
  //   }
  // }, []);
  // const handleBannerLoad = () => {
  //   setIsBannerLoaded(true);
  // };
  const lastTrackTsRef = React.useRef(0);
  const handleButtonClick = React.useCallback(() => {
    const now = Date.now();
    // pointerdown + click can both fire; suppress duplicates in a short window
    // so the dataLayer event is pushed once per user intent.
    if (now - lastTrackTsRef.current < 300) return;
    lastTrackTsRef.current = now;
    trackCtaClick({
      ctaName: "Call Us",
      ctaLocation: "condition_banner",
      destination: "tel:+918448156500",
    });
  }, []);
  const defaultSupportNote = "In person mental health support available in Delhi, Gurgaon, Bangalore and Hyderabad";
  return (
    <BannerSectionWrapper
      bannerImageDesktop={bannerImageDesktop}
      bannerImageTab={bannerImageTab}
    >
      <BannerSectionInnerSection>
        <BannerResponsiveBg>
          <img
            alt={title ? `${title} banner` : "banner"}
            src={bannerImageMobile ? bannerImageMobile : ResponsiveImageOpt}
            className="mbl-home-page-logo"
            width={600}
            height={416}
            fetchpriority="high"
            decoding="async"
          />
        </BannerResponsiveBg>
        <BannerContentData disorderPage={disorderPage}>
          <img
            fetchpriority="high"
            className="mbl-home-page-logo"
            style={{ height: "40px", width: "auto" }}
            src={SukoonLogoImg}
            alt="Sukoon"
            width={120}
            height={40}
            decoding="async"
          />
          <BannerSupportFlexWrapper>
            <img
              src={DisorderSupportBannerIcon}
              alt=""
              width={24}
              height={24}
              decoding="async"
            />
            <p>
              {headerBannerSupportNote || defaultSupportNote}
            </p>
          </BannerSupportFlexWrapper>
          <h1>{title}</h1>
          <p>{subTitle}</p>
          <a
            href="tel:+918448156500"
            onPointerDown={handleButtonClick}
            onClick={handleButtonClick}
            id="callUsCta"
            className="callUsCta"
            role="button"
          >
            Call Us
          </a>
        </BannerContentData>
      </BannerSectionInnerSection>
      <BannerDoctorFlexWrapper>
        <DoctorFlexWrapper>
          <DoctorImage>
            {doctorImage ? (
              <img
                src={doctorImage}
                alt={doctorName || "Clinician"}
                width={56}
                height={56}
                decoding="async"
              />
            ) : null}
          </DoctorImage>
          <DoctorContent>
            <p>
              Clinically Reviewed by : <a href={doctorPage}>{doctorName}</a>
            </p>
            <p>
              {doctorSpeciality}, <a href="/">Sukoon Health</a>
            </p>
          </DoctorContent>
        </DoctorFlexWrapper>
      </BannerDoctorFlexWrapper>
    </BannerSectionWrapper>
  );
}
