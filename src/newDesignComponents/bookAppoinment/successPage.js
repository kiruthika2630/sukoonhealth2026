// eslint-disable-next-line no-unused-vars
import React from "react";
import { SuccessPageSubWrapper, SuccessPageWrapper } from "./style";
import CloudinaryImage from "../../components/CloudinaryImage";

export default function SuccessPageComponent() {
  return (
    <SuccessPageWrapper>
      <SuccessPageSubWrapper>
        <CloudinaryImage
          src="../../newDesignImages/homepage/request-submit.svg"
          alt="success"
        />
        <h4>Request has been sent successfully!</h4>
        <p>You will be contacted soon by our team.</p>
      </SuccessPageSubWrapper>
    </SuccessPageWrapper>
  );
}
