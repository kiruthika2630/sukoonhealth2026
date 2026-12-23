import React from "react";
import { ModalSectionWrapper } from "./modalContentStyle";
import AppoinmentForm from "../bookAppoinment/appoinmentForm";
import CloseIcon from "../../images/insurance/insurance-modal-close.svg";
import {
  InsuranceCloseSection,
  InsuranceMainSection,
} from "../insurance/insuranceStyle";

export default function ModalContent({ modalForm, onCloseModal }) {
  const [displayMsg, setDisplayMsg] = React.useState(false);
  return (
    <ModalSectionWrapper>
      <InsuranceMainSection formContent displayMsg={displayMsg}>
        {!displayMsg ? <h3>Please fill in the form for us!</h3> : null}
        <InsuranceCloseSection
          role="button"
          tabIndex={0}
          onClick={onCloseModal}
          onKeyPress={onCloseModal}
        >
          <img src={CloseIcon} alt="closeIcon"  />
        </InsuranceCloseSection>
      </InsuranceMainSection>
      <AppoinmentForm
        modalForm={modalForm}
        btnName="Request a Call Back"
        displayMsg={displayMsg}
        setDisplayMsg={setDisplayMsg}
      />
    </ModalSectionWrapper>
  );
}
