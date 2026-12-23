import React, { useEffect } from "react";
import { StaticImage } from "gatsby-plugin-image";

import SecondaryHeaderTitle from "../secondaryHeaderTitle";
import {
  FacilitiesHeaderCardContainer,
  FacilitiesContainerGurugon,
  FacilitiesTextGurugon,
  FacilitiesLabelGurugon,
  FacilitiesSpanWrapper,
  FacilitiesBtnWrapper,
} from "./facilitiesHeaderCardStyle.js";
import BookAppointmentModal from "../bookAppointmentModal";
import { OutlineButton } from "../button/index.js";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style.js";
import TouchForm from "../getInTouch/touchForm";
import SukoonLogo from "../../images/homePage/mbllogo.svg";
import { trackCtaClick } from "../../utils/ctaTracking";

function FacilitiesHeader(props) {
  const {
    title,
    subTitle,
    headerImage,
    description,
    trustIndicators,
    subLine,
    responsiveImage,
    spanMargin,
    facilitiesPageProp,
    international,
    pageTitle,
    locationUrl,
    bookAppointmentHref = "http://patient.sukoonhealth.com/",
  } = props;
  const [openModal, setOpenModal] = React.useState(false);
  const [formSuccess, setformSuccess] = React.useState(false);
  // const isBrowser = typeof window !== "undefined";
  const [isModalOpen] = React.useState(false);

  useEffect(() => {
    if (isModalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isModalOpen]);
  useEffect(() => {
    if (openModal) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [openModal]);

  // const gotoVirtualTourSection = () => {
  //   if (isBrowser) {
  //     const elem = document.getElementById("virtual-tour");
  //     if (elem !== null) {
  //       elem.scrollIntoView({ behavior: "smooth", inline: "nearest" });
  //     }
  //   }
  // };

  const onOpenModal = React.useCallback(() => {
    setOpenModal(true);
  });
  const onCloseMainModal = React.useCallback(() => {
    setOpenModal(false);
  });
  const handleBookAppointmentClick = React.useCallback(() => {
    trackCtaClick({
      ctaName: "Book Appointment",
      ctaLocation: "location_banner",
      destination: bookAppointmentHref,
    });
  }, [bookAppointmentHref]);
  return (
    <>
      <FacilitiesHeaderCardContainer
        bgImage={headerImage}
        customStyle="blog"
        responsiveImage={responsiveImage}
        title={title}
        international={international}
      >
        <React.Fragment>
          <FacilitiesContainerGurugon international={international}>
            <FacilitiesTextGurugon
              title={title}
              facilitiesPageProp={facilitiesPageProp}
              pageTitle={pageTitle}
            >
              {" "}
              <MaxWidthContainer>
                {title !== "Blog" ||
                  (!international && (
                    <FacilitiesLabelGurugon>Discover</FacilitiesLabelGurugon>
                  ))}
                {title === "Blog" && (
                  <img
                    className="mbl-home-page-logo blog-page"
                    style={{ height: "40px" }}
                    src={SukoonLogo}
                    alt="logo"
                  />
                )}
                <SecondaryHeaderTitle
                  title={title ? title : "Gurgaon"}
                  newDesign
                  subTitle={subTitle ? subTitle : ""}
                  colorChange={true}
                  noBreak={false}
                  responsiveMargin="0 0 0.75rem"
                  spanMargin={spanMargin}
                  newResponsiveChanges
                />
                <FacilitiesSpanWrapper
                  dangerouslySetInnerHTML={{ __html: description }}
                  title={title}
                  international={international}
                />
                {trustIndicators && (
                  <ul style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px 24px", color: "white", padding: 0, margin: "20px 0", listStyle: "none", maxWidth: "920px", textAlign: "left" }}>
                    {trustIndicators.map(item => (
                      <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "10px", minWidth: 0, fontSize: "clamp(13px, 1.2vw, 18px)", lineHeight: 1.5 }}>
                        <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "22px", height: "22px", flexShrink: 0, borderRadius: "50%", background: "#e3f5ed", color: "#17443e", fontSize: "15px", fontWeight: 700 }}>✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {subLine ? (
                  <React.Fragment>
                    <br />{" "}
                    <FacilitiesSpanWrapper
                      dangerouslySetInnerHTML={{ __html: subLine }}
                    />{" "}
                  </React.Fragment>
                ) : (
                  <div></div>
                )}
                {!international && (
                  <>
                    {title !== "Blog" && (
                      <FacilitiesBtnWrapper>
                        <a
                          href={bookAppointmentHref}
                          onClick={handleBookAppointmentClick}
                          {...(String(bookAppointmentHref).includes(
                            "patient.sukoonhealth.com",
                          )
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        >
                          <OutlineButton
                            name="Book Appointment"
                            id="appoinmentBookModal"
                            className="appoinmentBookModal"
                          />
                        </a>
                        {facilitiesPageProp ? 
                          <a href={locationUrl ? locationUrl : ""}
                            target="_blank"
                            rel="canonical"
                            id="location_btn"
                          >
                            Go To Location
                          </a> : null}
                      </FacilitiesBtnWrapper>
                    )}
                  </>
                )}
                {international && (
                  <FacilitiesBtnWrapper>
                    {/* <a href="http://patient.sukoonhealth.com/" target="_blank"> */}
                    <OutlineButton
                      // onClick={handleClick}
                      name="Book Free Consultation"
                      onClick={onOpenModal}
                      id="virtual_consultation"
                    />
                    {/* </a> */}
                  </FacilitiesBtnWrapper>
                )}
              </MaxWidthContainer>
            </FacilitiesTextGurugon>
          </FacilitiesContainerGurugon>
          <BookAppointmentModal
            open={openModal}
            onCloseModal={onCloseMainModal}
            title={!formSuccess ? "Free virtual consultation" : ""}
          >
            <TouchForm
              formSuccess={formSuccess}
              setformSuccess={setformSuccess}
              frompath="virtual-consultations"
            />
          </BookAppointmentModal>
        </React.Fragment>
      </FacilitiesHeaderCardContainer>
    </>
  );
}

export default FacilitiesHeader;
