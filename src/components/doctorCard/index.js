import React, { useEffect } from "react";
import {
  CusModalStyle,
  DoctorCardSubTitle,
  DoctorCardTextWrapper,
  DoctorCardTitle,
  DoctorCardWrapper,
  ModalFirstWrapper,
  ModalTextWrapper,
  ModalWrapper,
  SubLabel,
  CardCloseDoctor,
  DoctorImageDetailView,
} from "./doctorCardStyle";
import Modal from "react-modal";
import CloseBtn from "../../images/Close.svg";
import { getUrlFromImportPath } from "../../utils/cloudinary";
import { ExperienceContainer } from "../../newDesignComponents/doctorsCard/style";

const BriefCaseImage = getUrlFromImportPath(
  "../../newDesignImages/homepage/brief-case.svg"
);

export default function DoctorCardComponent({ doctor, widthChange, tabIndex }) {
  const [open, setOpen] = React.useState(false);
  const handleModalOpen = React.useCallback(() => {
    setOpen(true);
  });
  const onCloseModal = React.useCallback(() => {
    setOpen(false);
  });
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [open]);
  const Details = () => {
    return (
      <ModalTextWrapper>
        <p>
          Name: <span> {doctor.name}</span>{" "}
        </p>
        <p>
          Qualification: <span> {doctor.title}</span>
        </p>
        <p>
          Designation: <span>{doctor.position}</span>{" "}
        </p>
        {doctor.specialisation ? (
          <p>
            Specialisation: <span>{doctor.specialisation}</span>{" "}
          </p>
        ) : null}
        <p>
          {" "}
          <span>{doctor.bio} </span>
        </p>
      </ModalTextWrapper>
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
            <DoctorImageDetailView src={doctor.path} alt="doc_images" />
            <ExperienceContainer top="10px" width="auto">
              <img src={BriefCaseImage} alt="experience" />
              <p>{doctor.experience} years</p>
            </ExperienceContainer>
          </div>
          <Details />
        </ModalFirstWrapper>
        {/* <ModalSecondWrapper>
          <p> {doctor.bio} </p>
        </ModalSecondWrapper> */}
      </ModalWrapper>
    );
  };
  return (
    <>
      <DoctorCardWrapper
        bg={doctor.path}
        onClick={handleModalOpen}
        widthChange={widthChange}
      >
        <DoctorCardTextWrapper>
          <DoctorCardTitle>{doctor.name}</DoctorCardTitle>
          <DoctorCardSubTitle>{doctor.title}</DoctorCardSubTitle>
          <SubLabel>{doctor.position}</SubLabel>
        </DoctorCardTextWrapper>
        <ExperienceContainer right="15px" top="10px" width="auto">
          <img src={BriefCaseImage} alt="experience" />
          <p>{doctor.experience} years</p>
        </ExperienceContainer>
      </DoctorCardWrapper>
      {!tabIndex && (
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
