import React from "react";
import {
  AnxdietyCardWrapper,
  CardSpanTitle,
  ImageWrapper,
  ModalTextWrapper,
  SubParaWrapper,
  TextWrapper,
  modalStyle,
} from "./anxietyCardStyle";
import RightArrow from "../../images/internationalPatients/right_arrow.png";
import Modal from "react-modal";
import ModalContent from "../../newDesignComponents/ModalContent";
import { ModalMainSectionWrapper } from "../../newDesignComponents/ModalContent/modalContentStyle";
export default function AnxdietyCard(props) {
  const {
    src,
    label,
    title,
    cardHeight,
    innerHeight,
    fromLocation,
    forInternational,
    linkText,
    cardfor,
  } = props;
  const [imageAltName] = React.useState("...");
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleClick = React.useCallback(() => {
    setIsModalOpen(true);
  }, []);
  const onCloseModal = React.useCallback(() => {
    setIsModalOpen(false);
  }, []);

  React.useEffect(() => {
    if (isModalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isModalOpen]);
  return (
    <ModalMainSectionWrapper>
      <AnxdietyCardWrapper
        cardHeight={cardHeight}
        imageheight={innerHeight}
        fromPath={fromLocation}
        intStyle={forInternational}
      >
        <ImageWrapper imageheight={innerHeight} intStyle={forInternational}>
          <div>
            <img src={src} alt={imageAltName} preload="true" />
          </div>
        </ImageWrapper>
        <TextWrapper intStyle={forInternational} cardfor={cardfor}>
          <p>
            {title && <CardSpanTitle>{title.toUpperCase()}</CardSpanTitle>}
            <SubParaWrapper>{label}</SubParaWrapper>
            {linkText ? (
              <ModalTextWrapper onClick={handleClick}>
                Book Free Consultation
                <span>
                  <img src={RightArrow} alt="right-arrow" />
                </span>
              </ModalTextWrapper>
            ) : (
              ""
            )}
          </p>
        </TextWrapper>
      </AnxdietyCardWrapper>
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
