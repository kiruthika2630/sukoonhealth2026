import React from "react";

import { Link } from "gatsby";
import {
  MainImageWrapper,
  MediaWrapper,
  BackWrapper,
  ResumeContent,
} from "../mediaDetail/mediaDetailStyle";
import DetailHeader from "../../images/career/detailHeader.png";
import {
  JobsHeaderContainer,
  JobContentWrapper,
  CareerDetailWrapper,
} from "./jobsStyle";
import { PrimaryLargeButton } from "../button";
import { Markup } from "interweave";
import Modal from "react-modal";

function JobsHeader({ dataObj }) {
  const [open, setOpen] = React.useState(false);
  const handleApply = React.useCallback(() => {
    setOpen(true);
  });
  const onCloseModal = React.useCallback(() => {
    setOpen(false);
  });
  const modalStyle = {
    overlay: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      // transition: "all 2s",
      zIndex: "33333",
    },
    content: {
      background: "#fff",
      boxShadow: "0px 0px 24px 0px #00000012",
      border: "1px solid #E0E0E0",
      borderRadius: "10px",
      maxWidth: "740px",
      position: "static",
      maxHeight: "92vh",
      padding: "2rem",
      boxSizing: "border-box",
    },
  };
  const BackFun = React.useCallback(() => {
    window.history.go(-1);
  });
  const BtnBack = () => {
    return (
      <Link>
        <MediaWrapper onClick={BackFun}>
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 320 512"
              width="36"
              height="36"
            >
              <path d="M41.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 256 246.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z" />
            </svg>
          </div>
          <BackWrapper>
            <p> Back</p>
          </BackWrapper>
        </MediaWrapper>
      </Link>
    );
  };
  return (
    <CareerDetailWrapper>
      <BtnBack />
      <MainImageWrapper>
        <img alt="MediaImage" src={DetailHeader} />
      </MainImageWrapper>
      <JobsHeaderContainer>
        <h1>{dataObj.title}</h1>
        <div>
          <PrimaryLargeButton
            name="Apply to the job"
            onClick={handleApply}
            id="job_apply"
            className="job_apply"
          />
        </div>
      </JobsHeaderContainer>
      <JobContentWrapper>
        <span>
          <Markup content={dataObj.description.data.description} />
        </span>
      </JobContentWrapper>
      {open && (
        <Modal
          isOpen={open}
          onRequestClose={onCloseModal}
          ariaHideApp={false}
          style={modalStyle}
        >
          <ResumeContent>
            <h4>
              Send your Resume to the mail Id : <i>careers@sukoonhealth.com</i>
            </h4>
          </ResumeContent>
        </Modal>
      )}
    </CareerDetailWrapper>
  );
}

export default JobsHeader;
