// eslint-disable-next-line no-unused-vars
import React from "react";
import Title from "../title";

import CloudinaryImage from "../../components/CloudinaryImage";
import { InsuranceImagesWrapper } from "./insuranceStyle";

export default function InsuranceContent() {
  return (
    <div className="insurance-section">
      <Title
        headerColor="#272727"
        title="Introducing Cashless Insurance"
        subTitle="For the 1st time in India, we're pioneering Cashless Insurance with top insurance providers."
      />
      <InsuranceImagesWrapper>
        <CloudinaryImage
          className="insurance-image"
          src="../../images/homePage/hdfc.png"
          alt="HDFC Insurance"
        />
        <CloudinaryImage
          className="insurance-image"
          src="../../images/homePage/icici.png"
          alt="ICICI Insurance"
        />
        <CloudinaryImage
          className="insurance-image"
          src="../../images/homePage/aditya.png"
          alt="Aditya Birla Insurance"
        />
        <CloudinaryImage
          className="insurance-image"
          src="../../images/homePage/magma.png"
          alt="Magma Insurance"
        />
        <CloudinaryImage
          className="insurance-image"
          src="../../images/homePage/reliance.png"
          alt="Reliance Insurance"
        />
      </InsuranceImagesWrapper>
    </div>
  );
}
