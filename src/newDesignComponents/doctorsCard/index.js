// eslint-disable-next-line no-unused-vars
import React, { useEffect } from "react";
import {
  BookNowWrapper,
  BtnMainWrapper,
  CardMainWrapper,
  DoctorsCardWrapper,
  DoctorTextContainer,
  ExperienceContainer,
  ExpertDesignation,
  ExpertsMainImage,
  SubCardWrapper,
} from "./style";
import {
  CusModalStyle,
  ModalFirstWrapper,
  ModalTextWrapper,
  ModalWrapper,
  CardCloseDoctor,
  DoctorImageDetailView,
} from "../../components/doctorCard/doctorCardStyle.js";
import Modal from "react-modal";
import CloseBtn from "../../images/Close.svg";
import { getUrlFromImportPath } from "../../utils/cloudinary";
import { PrimaryLargeButton } from "../../components/button/index.js";
import { trackCtaClick } from "../../utils/ctaTracking";

const BriefCaseImage = getUrlFromImportPath(
  "../../newDesignImages/homepage/brief-case.svg"
);
const RightArrowExperts = getUrlFromImportPath(
  "../../newDesignImages/homepage/right-arrow_experts.png"
);

function Doctor({ dataObj, isCarouselBeingSwiped, tabSelected }) {
  const [open, setOpen] = React.useState(false);
  const handleBookAppointmentClick = React.useCallback(() => {
    trackCtaClick({
      ctaName: "Book Appointment",
      ctaLocation: "experts_section_doctor_card",
      destination: dataObj?.url || "",
    });
  }, [dataObj?.url]);
  const handleModalOpen = React.useCallback(() => {
    if (!isCarouselBeingSwiped) {
      const baseUrl = `${window.location.origin}${window.location.pathname}`;
      const newUrl = `${baseUrl}?doctor=${dataObj?.Slug}`;
      window.history.pushState({ path: newUrl }, "", newUrl);
      setOpen(true);
    }
  }, [isCarouselBeingSwiped, dataObj?.Slug]);
  const onCloseModal = React.useCallback(() => {
    setOpen(false);
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const newUrl = baseUrl;
    window.history.replaceState({ path: newUrl }, "", newUrl);
  }, []);
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [open]);

  // Read query params only in the browser — window is unavailable during Gatsby SSR.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const doctorSlug = new URLSearchParams(window.location.search).get("doctor");
    if (doctorSlug === dataObj?.Slug) {
      setOpen(true);
    }
  }, [dataObj?.Slug]);

  const Details = () => {
    return (
      <CardMainWrapper>
        <SubCardWrapper>
          <ExpertDesignation>
            <p>
              Name: <span> {dataObj?.title}</span>{" "}
            </p>
            <p>
              Qualification: <span> {dataObj?.qualification}</span>
            </p>
          </ExpertDesignation>{" "}
          {dataObj?.book_appoinment === true ? (
            <BtnMainWrapper>
              <a
                href={dataObj?.url}
                target="_blank"
                rel="canonical"
                onClick={handleBookAppointmentClick}
              >
                <PrimaryLargeButton
                  name="Book Appointment"
                  // onClick={handleClick}
                  id="appoinmentBookModal"
                  className="appoinmentBookModal"
                  type="submit"
                />
              </a>
            </BtnMainWrapper>
          ) : null}
        </SubCardWrapper>
        <ModalTextWrapper>
          <p>
            Designation: <span>{dataObj?.designation}</span>{" "}
          </p>
          {dataObj?.specialisation ? (
            <p>
              Specialisation: <span>{dataObj.specialisation}</span>{" "}
            </p>
          ) : null}
          <p>
            {" "}
            <span>{dataObj?.bio} </span>
          </p>
        </ModalTextWrapper>
      </CardMainWrapper>
    );
  };
  const DetailView = () => {
    return (
      <ModalWrapper>
        <CardCloseDoctor
          src={CloseBtn}
          alt="close-btn"
          onClick={onCloseModal}
        />
        <ModalFirstWrapper>
          <div className="image-container">
            <DoctorImageDetailView
              src={dataObj?.profile?.url}
              alt={`doc_image_${dataObj?.title}`}
            />
           {tabSelected !== "psychologists" && (
		  <ExperienceContainer top="10px" width="auto">
 		  <img src={BriefCaseImage} alt="experience" />
		  <p>{dataObj?.experience} years</p>
		  </ExperienceContainer>
	   )}
          </div>
          <Details />
        </ModalFirstWrapper>
      </ModalWrapper>
    );
  };
  return (
    <>
      <DoctorsCardWrapper height={tabSelected === "psychiatrist" ? "100%" : ""}>
        <ExpertsMainImage
          src={dataObj?.profile?.url}
          alt={`doc_image_${dataObj?.title}`}
          onClick={handleModalOpen}
          loading="lazy"
        />
        <DoctorTextContainer heightProp={dataObj?.book_appoinment}>
          <div onClick={handleModalOpen}>
            <p>{dataObj?.title}</p>
            <span>{dataObj?.qualification}</span>
          </div>
          {dataObj?.book_appoinment === true ? (
            <a
              href={dataObj?.url}
              target="_blank"
              rel="canonical"
              onClick={handleBookAppointmentClick}
            >
              <BookNowWrapper>
                <h5>
                  Book Appointment
                  <img src={RightArrowExperts} alt="right-arrow" />
                </h5>
              </BookNowWrapper>
            </a>
          ) : null}
        </DoctorTextContainer>
       {tabSelected !== "psychologists" && (
	  <ExperienceContainer>
	  <img src={BriefCaseImage} alt="experience" />
	  <p>{dataObj?.experience} years</p>
	  </ExperienceContainer>
       )}
      </DoctorsCardWrapper>
      {open && (
        <Modal
          style={CusModalStyle}
          isOpen={open}
          onRequestClose={onCloseModal}
          ariaHideApp={false}
        >
          <DetailView />
        </Modal>
      )}
    </>
  );
}
export default Doctor;
