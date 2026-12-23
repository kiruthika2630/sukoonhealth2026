import React from "react";

import {
  ModalInnerWrapper,
  ModalLeftSection,
  ModalRightSection,
  ModalWrappers,
} from "./customModalStyle";
import RightArrow from "../../images/facilities/rightArrow.svg";
import LeftArrow from "../../images/facilities/leftArrow.svg";

export default function CustomModal({ children, onPrev, onNext }) {
  let initialTouchPosition = null;
  const [imageAltName] = React.useState("right arrow button");
  const handleTouchStart = React.useCallback(
    (event) => (initialTouchPosition = event.touches[0].clientX)
  );
  const handleTouchMove = React.useCallback((event) => {
    if (initialTouchPosition === null) return;

    const currentTouchPosition = event.touches[0].clientX;
    const distance = currentTouchPosition - initialTouchPosition;

    if (distance > 0 && distance >= 100) {
      onPrev();
      initialTouchPosition = null;
    } else if (distance < 0 && distance <= -100) {
      onNext();
      initialTouchPosition = null;
    }
  });

  const handleTouchEnd = React.useCallback(() => {
    initialTouchPosition = null;
  });

  return (
    <ModalWrappers>
      <ModalLeftSection>
        <img
          onClick={onPrev}
          src={LeftArrow}
          alt="left arrow button"
          onKeyUp={onPrev}
          role="presentation"
        />
      </ModalLeftSection>
      <ModalInnerWrapper
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {children}
      </ModalInnerWrapper>
      <ModalRightSection>
        <img
          onClick={onNext}
          src={RightArrow}
          alt={imageAltName}
          onKeyDown={onNext}
          role="presentation"
        />
      </ModalRightSection>
    </ModalWrappers>
  );
}
