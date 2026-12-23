import React from "react";
import {
  InternationTitleWrapper,
  VisionCardWrapper,
  VisionImageWrapper,
  VisionSubCardWrapper,
  modalStyle,
} from "./aboutUSStyles";
import RightArrow from "../../images/internationalPatients/right_arrow.png";
import { ModalTextWrapper } from "../anxietyCard/anxietyCardStyle";
import Modal from "react-modal";
import ModalContent from "../../newDesignComponents/ModalContent";
import Title from "../../newDesignComponents/title";

export default function VisionMissionCard(props) {
  const { cardData, isInternationalPage, onOpenModal } = props;
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  // const handleClick = React.useCallback(() => {
  //   setIsModalOpen(true);
  // }, []);
  const onCloseModal = React.useCallback(() => {
    setIsModalOpen(false);
  }, []);

  React.useEffect(() => {
    if (isModalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isModalOpen]);
  return (
    <>
      {isInternationalPage && (
        <InternationTitleWrapper>
          <Title title="Plan your Visit today" />
        </InternationTitleWrapper>
      )}
      <VisionCardWrapper>
        {cardData.map((card, index) => (
          <VisionSubCardWrapper
            key={index}
            isInternationalPage={isInternationalPage}
          >
            {isInternationalPage ? null : (
              <VisionImageWrapper minWidth={card.minWidth}>
                <img src={card.path} alt="vision-image" />
              </VisionImageWrapper>
            )}

            <h5>{card.title}</h5>
            <p dangerouslySetInnerHTML={{ __html: card.description }} />
            {card.hyperlink ? (
              <ModalTextWrapper onClick={onOpenModal}>
                Book Free Consultation
                <span>
                  <img src={RightArrow} alt="right-arrow" />
                </span>
              </ModalTextWrapper>
            ) : (
              ""
            )}
          </VisionSubCardWrapper>
        ))}
      </VisionCardWrapper>

      <Modal
        style={modalStyle}
        isOpen={isModalOpen}
        onRequestClose={onCloseModal}
        ariaHideApp={false}
      >
        <ModalContent modalForm onCloseModal={onCloseModal} />
      </Modal>
    </>
  );
}
