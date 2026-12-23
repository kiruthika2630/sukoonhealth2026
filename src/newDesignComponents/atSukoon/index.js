// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  AtSukoonImageWrapper,
  AtSukoonMobileText,
  AtSukoonSecondaryText,
  AtSukoonTextWrapper,
  AtSukoonWrapper,
  MidResponsiveImage,
  MobileAtSukoonImage,
} from "./atSukoonStyle";
import Title from "../title";
// import { StaticImage } from "gatsby-plugin-image";
export default function AtSukoon({ homepageContent = false }) {
  return (
    <AtSukoonWrapper>
      
      <div className="at-sukoon-flex-wrapper">
        <AtSukoonTextWrapper>
          <AtSukoonSecondaryText>
            <Title
              title={homepageContent ? "Psychiatric Care In India Has A New Standard. We built it." : "Redefining Patient-Centred Care in India"}
              subTitle={homepageContent ? "<p class='inner-para'>At Sukoon Health, recovery is guided by science, experience, and a commitment to better outcomes.</p><p class='inner-para'>Our approach is built around internationally recognised clinical standards, structured care, and outcomes that help us continually strengthen the way we care for every person.</p><p class='inner-para'>Here is what that looks like.</p>" : "<p class='inner-para'>Our chain of psychiatric hospitals offers residential and outpatient psychiatry, psychology and de-addiction services in India.</p><p class='inner-para'>We firmly believe in a holistic approach to mental health care to ensure each aspect of a patient’s well-being is addressed. Our multidisciplinary team of India’s experts bring combined 75+ years of experience, collaborating closely to create treatment plans personalised to your needs. Within just two weeks of treatment, 83% of our clients reported an improvement in their mental health.</p><p class='inner-para'><b>At Sukoon, we recognise that mental illness is a challenge, but we believe it doesn’t have to be a disability.</b></p> <p class='inner-para'>We are here to support you at every step of your recovery journey.</p>"}
              fontSize="28px"
              headerColor="#484848"
              fontFamily="Lato-Regular"
              fontWeight="600"
              lineHeight="34px"
              subLineHeight="30px"
              responsiveFont="24px"
              responsiveSubline="32px"
              propsMargin="0 0 1.2rem"
            />
          </AtSukoonSecondaryText>
        </AtSukoonTextWrapper>
       
       
        <AtSukoonMobileText>
          <Title
            title={homepageContent ? "Psychiatric Care In India Has A New Standard. We built it." : "Redefining Patient-Centred Care in India"}
            subTitle={homepageContent ? "<p class='inner-para'>At Sukoon Health, recovery is guided by science, experience, and a commitment to better outcomes.</p><p class='inner-para'>Our approach is built around internationally recognised clinical standards, structured care, and outcomes that help us continually strengthen the way we care for every person.</p><p class='inner-para'>Here is what that looks like.</p>" : "<p class='inner-para'>Our chain of psychiatric hospitals offers residential and outpatient psychiatry, psychology and de-addiction services in India.</p><p class='inner-para'>We firmly believe in a holistic approach to mental health care to ensure each aspect of a patient’s well-being is addressed. Our multidisciplinary team of India’s experts bring combined 75+ years of experience, collaborating closely to create treatment plans personalised to your needs. Within just two weeks of treatment, 83% of our clients reported an improvement in their mental health.</p><p class='inner-para'><b>At Sukoon, we recognise that mental illness is a challenge, but we believe it doesn’t have to be a disability.</b></p> <p class='inner-para'>We are here to support you at every step of your recovery journey.</p>"}
          />
        </AtSukoonMobileText>
      </div>
    </AtSukoonWrapper>
  );
}
