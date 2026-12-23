import React from "react";
import {
  MeraSukoonImageWrapper,
  MeraSukoonmaxWidthWrapper,
  MeraSukoonSubTitle,
  MeraSukoonTitleWrapper,
  MeraSukoonWrapper,
  ContactUsBtnWrapper,
} from "./meraSukoonStyle";
import { MeraSukoonDataArray } from "../arrayNewData/arrayNewData";
import Title from "../title";

export default function MeraSukoon({ homepageContent = false }) {
  return (
    <MeraSukoonmaxWidthWrapper>
      <div>
        <MeraSukoonTitleWrapper>
          <Title
            title={homepageContent ? "MERA Sukoon" : "Introducing MERA Sukoon"}
            subTitle={homepageContent ? "24x7 Mental Health Emergency Response & Admission Services" : "Your Lifeline in Mental Health Emergencies"}
            // subHeaderColor="#484848"
            // subLineHeight="44px"
            // subHeaderFontSize="36px"
            h1Tag={!homepageContent}
            // subHeaderFontWeight="600"
            // fontFamilySubHeader="Lato-Semibold"
          />
          {/* <a href="/get-in-touch" target="_blank">
            <button>Contact Us</button>
          </a> */}
        </MeraSukoonTitleWrapper>
        <MeraSukoonSubTitle>
          {homepageContent ? (
            <>
              Compliant with the <a href="https://www.indiacode.nic.in/bitstream/123456789/2249/1/A2017-10.pdf" style={{ color: "inherit", textDecoration: "underline" }}>Mental Healthcare Act 2017</a>, MERA Sukoon combines clinical expertise with structured protocols for all mental health emergencies*.
            </>
          ) : (
            <>
          Mental health emergencies can arise suddenly and require immediate,
          professional intervention. With MERA Sukoon (Mental Health Emergency
          Response and Admission), you now have 24x7 access to our team of
          mental health experts ready to help your loved ones in distress. 
        </>
          )}
        </MeraSukoonSubTitle>
      </div>
      <MeraSukoonWrapper>
        {MeraSukoonDataArray.map((image) => (
          <MeraSukoonImageWrapper
            key={image}
            onClickModal={image.onClickModal}
            cusPadding={image.cusPadding}
          >
            <img src={image.src} alt={image.alt} preload="true" />
            <p dangerouslySetInnerHTML={{ __html: image.text }} />
          </MeraSukoonImageWrapper>
        ))}
      </MeraSukoonWrapper>
      <ContactUsBtnWrapper className="contact-us-btn">
        <a href="tel:+918448156500">Contact Us</a>
      </ContactUsBtnWrapper>
    </MeraSukoonmaxWidthWrapper>
  );
}
