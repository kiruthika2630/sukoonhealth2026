// eslint-disable-next-line no-unused-vars
import React, { useCallback, useEffect, useState } from "react";
import {
  ResidentButtonWrapper,
  ResidentCardWrapper,
  ResidentContentWrapper,
  ResidentImageWrapper,
  ResponsiveResidentImageWrapper,
  modalStyle,
} from "./residentLoungesStyle";
import Modal from "react-modal";
import { ModalMainSectionWrapper } from "../../newDesignComponents/ModalContent/modalContentStyle";
import { PrimaryLargeButton } from "../button";
import { Link } from "gatsby";
import ModalContent from "../../newDesignComponents/ModalContent";
import { trackCtaClick } from "../../utils/ctaTracking";

export default function ResidentCard(props) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    headingTag: Heading = "h4",
    residentImage,
    title,
    description,
    responsiveImage,
    imgAltText,
    takeTourHref,
    bookAppointmentHref = "http://patient.sukoonhealth.com/",
  } = props;

  const onCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  useEffect(() => {
    if (isModalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isModalOpen]);

  const isBrowser = typeof window !== "undefined";
  const handleBookAppointmentClick = useCallback(() => {
    trackCtaClick({
      ctaName: "Book Appointment",
      ctaLocation: "resident_lounges_section",
      destination: bookAppointmentHref,
    });
  }, [bookAppointmentHref]);

  const gotoVirtualTourSection = () => {
    if (isBrowser) {
      const elem = document.getElementById("virtual-tour");
      if (elem !== null) {
        elem.scrollIntoView({ behavior: "smooth", inline: "nearest" });
      }
    }
  };

  return (
    <ModalMainSectionWrapper margin="0 20px">
      <ResidentCardWrapper>
        <ResidentContentWrapper>
          <div>
            <Heading>{title}</Heading>
            <p>{description}</p>
          </div>
          <ResidentButtonWrapper>
            <a
              href={bookAppointmentHref}
              onClick={handleBookAppointmentClick}
              {...(String(bookAppointmentHref).includes("patient.sukoonhealth.com")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <PrimaryLargeButton
                name="Book Appointment"
                id="appoinmentBookModal"
                className="appoinmentBookModal"
                type="submit"
              />
            </a>
            {takeTourHref ? (
              <Link to={takeTourHref}>
                <div>
                  <p>Take a tour</p>
                </div>
              </Link>
            ) : (
              <Link to="#">
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    gotoVirtualTourSection();
                  }}
                >
                  <p>Take a tour</p>
                </div>
              </Link>
            )}
          </ResidentButtonWrapper>
        </ResidentContentWrapper>
        <ResidentImageWrapper>
          <img src={residentImage} alt={imgAltText} />
        </ResidentImageWrapper>
        <ResponsiveResidentImageWrapper>
          <img src={responsiveImage} alt={imgAltText} />
        </ResponsiveResidentImageWrapper>
      </ResidentCardWrapper>
      <Modal
        style={modalStyle}
        isOpen={isModalOpen}
        onRequestClose={onCloseModal}
        ariaHideApp={false}
      >
        <ModalContent modalForm onCloseModal={onCloseModal} />
      </Modal>
    </ModalMainSectionWrapper>
  );
}
