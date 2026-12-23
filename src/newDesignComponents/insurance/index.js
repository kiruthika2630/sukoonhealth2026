// eslint-disable-next-line no-unused-vars
import React, { useCallback, useEffect } from "react";
import {
  InsuranceCloseSection,
  InsuranceImageSection,
  InsuranceImageWrapper,
  InsuranceMainSection,
  InsuranceModalSectionWrapper,
  InsuranceModalWidthWrapper,
  InsuranceSectionWrapper,
  InsuranceheaderSection,
  modalStyle,
} from "./insuranceStyle";
import Modal from "react-modal";
import {
  insuranceArray,
  insuranceImageArray,
} from "../arrayNewData/arrayNewData";
import CloseIcon from "../../images/insurance/insurance-modal-close.svg";

export default function InsuranceSection() {
  const [clicked, setClicked] = React.useState(false);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [, setLoading] = React.useState(true);
  const handleClick = useCallback(
    (index) => {
      setClicked((prevState) => (index === prevState ? null : index));
      setIsModalOpen(true);
    },
    [setClicked, setIsModalOpen]
  );

  const onCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, [setIsModalOpen]);

  React.useEffect(() => {
    if (isModalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isModalOpen]);
  useEffect(() => {
    if (isModalOpen) {
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    } else {
      setLoading(true);
    }
  }, [isModalOpen]);
  return (
    <InsuranceModalWidthWrapper>
      <InsuranceSectionWrapper>
        {insuranceArray.map((image, index) => (
          <InsuranceImageWrapper
            key={image}
            clicked={index === clicked}
            onClick={() => {
              if (image.onClickModal) {
                handleClick(index);
              }
            }}
            onClickModal={image.onClickModal}
          >
            <img src={image.src} alt={image.alt} preload="true" />
            <p>{image.text}</p>
          </InsuranceImageWrapper>
        ))}
      </InsuranceSectionWrapper>
      <Modal
        style={modalStyle}
        isOpen={isModalOpen}
        onRequestClose={onCloseModal}
        ariaHideApp={false}
      >
        <InsuranceModalSectionWrapper>
          <InsuranceMainSection>
            <InsuranceheaderSection insuranceContent>
              <h3>All Major Insurances Accepted</h3>
              <p>
                We accept cashless options through the many healthcare insurance
                providers
              </p>
            </InsuranceheaderSection>
            <InsuranceCloseSection
              role="button"
              tabIndex={0}
              onClick={onCloseModal}
              onKeyPress={onCloseModal}
            >
              <img src={CloseIcon} alt="closeIcon" />
            </InsuranceCloseSection>
          </InsuranceMainSection>
          <InsuranceImageSection>
            {insuranceImageArray.map((data) => (
              <>
                <img key={data} src={data.imagePath} alt="health-insurance" />
              </>
            ))}
          </InsuranceImageSection>
        </InsuranceModalSectionWrapper>
      </Modal>
    </InsuranceModalWidthWrapper>
  );
}
