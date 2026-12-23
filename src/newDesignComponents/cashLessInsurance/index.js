import React from "react";
import Title from "../title";
import { StaticImage } from "gatsby-plugin-image";
import {
  InsuranceheaderSection,
  InsuranceImageSection,
  InsuranceMainSection,
  InsuranceModalSectionWrapper,
} from "../insurance/insuranceStyle";

export default function CashlessInsuranceComp() {
  return (
    <InsuranceModalSectionWrapper>
      <InsuranceMainSection>
        <InsuranceheaderSection insuranceContent>
          <Title
            title="Cashless Mental Health Insurance Coverage"
            subTitle="Empanelled with all major insurance providers"
          />
        </InsuranceheaderSection>
        {/* <InsuranceCloseSection
          role="button"
          tabIndex={0}
          onClick={onCloseModal}
          onKeyPress={onCloseModal}
        >
          <img src={CloseIcon} alt="closeIcon" />
        </InsuranceCloseSection> */}
      </InsuranceMainSection>
      <InsuranceImageSection>
        <StaticImage
          className="insurance-image"
          src="../../images/insuranceimages/HDFC-Ergo-logo.png"
          placeholder="blurred"
          width={150}
          height={50}
        />
        <StaticImage
          className="insurance-image"
          src="../../images/insuranceimages/logo_sbi.webp"
          placeholder="blurred"
          width={150}
          height={50}
        />
        <StaticImage
          className="insurance-image"
          src="../../images/insuranceimages/plunes.png"
          width={150}
          height={40}
          placeholder="blurred"
        />
        <StaticImage
          className="insurance-image"
          src="../../images/insuranceimages/allianz.webp"
          placeholder="blurred"
          width={150}
          height={90}
        />
        <StaticImage
          className="insurance-image"
          src="../../images/insuranceimages/Medi_Assist.webp"
          placeholder="blurred"
          width={150}
          height={35}
        />
        {/* {insuranceImageArray.map((data) => (
        <>
          <img
            key={data.key}
            src={data.imagePath}
            alt="health-insurance"
            // style={{ height: data.cusHeightData, width: "150px" }}
          />
        </>
      ))} */}
      </InsuranceImageSection>
    </InsuranceModalSectionWrapper>
  );
}
