import React, { useEffect, useState } from "react";
import { navigate } from "gatsby";
import {
  WhatWeTreatContainer,
  TitleWrapperContainer,
  HeaderContainer,
  BodyTreatWrapper,
  LeftToRightWrapper,
  TreatCardContainer,
  SpanTreat,
  TitleTreat,
  RightToLeftWrapper,
  ViewAllDiv,
  ResponsiveHeaderContainer,
  ResponsiveBodyWrapper,
  ResponsiveCardWrapper,
  ResponsiveCardFooterWrapper,
  ResponsiveSpanTreat,
  ResponsiveTitleTreat,
  modalStyle,
} from "./style";
import Title from "../title";
import { PrimaryLargeButton } from "../../components/button";
import Modal from "react-modal";
import ModalContent from "../ModalContent";
import { MaxWidthContainer } from "../bookAppoinment/style";
import { ModalMainSectionWrapper } from "../ModalContent/modalContentStyle";
import { trackCtaClick } from "../../utils/ctaTracking";

function WhatWeTreat() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [triggerAnimation, settringAnimation] = React.useState(false);

  const handleClick = React.useCallback(() => {
    setIsModalOpen(true);
  }, []);
  const handleBookAppointmentTracking = React.useCallback(() => {
    trackCtaClick({
      ctaName: "Book Appointment",
      ctaLocation: "treatment_expertise_section",
      destination: "http://patient.sukoonhealth.com/",
    });
  }, []);
  const onCloseModal = React.useCallback(() => {
    setIsModalOpen(false);
  }, []);
  useEffect(() => {
    if (isModalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isModalOpen]);

  const LeftToRightData = [
    {
      title: "Psychosis",
      description:
        "Advanced self-harm preventions are in place to manage hallucinations, disorganised thoughts, delusions, and other psychotic symptoms with utmost care.",
      redirectionPath: "/disorders/drug-deaddiction-treatment-in-india",
    },
    {
      title: `<a href='/disorders/alcohol-deaddiction-centre-in-india' target='_blank'>Alcohol</a> & <a href='/disorders/drug-deaddiction-treatment-in-india' target='_blank'>Substance</a> Deaddiction`,
      description:
        "We ensure accurate medical management of withdrawal symptoms, therapy <a href='/rehabilitation-services/alcohol-deaddiction/' target='_blank'>sessions</a>, and relapse prevention for complete recovery at our deaddiction <a href='/rehabilitation-centre-in-delhi/' target='_blank'>centres</a>.",
      redirectionPath: "/disorders/alcohol-deaddiction-centre-in-india",
    },
    {
      title: "<a href='/disorders/bipolar-disorder/' target='_blank'>Bipolar Disorder</a>",
      description:
        "Our <a href='/our-doctors/' target='_blank'>experts</a> help navigate through mood changes, fluctuations in energy levels, and intense emotional states by practising evidence-based treatments.",
    },
  ];

  const RighttoLeftData = [
    {
      title: "<a href='/disorders/persistent-depressive-disorder-dysthymia' target='_blank'>Depressive Disorder</a>",
      description:
        "We provide support and a personalised recovery plan for depression along with complimentary family <a href='/mental-health-consultation/mental-health-counselling-services/' target='_blank'>counselling</a>.",
    },
    {
      title: `<a href='/disorders/schizophrenia-treatment-in-india' target='_blank'>Schizophrenia</a>`,
      description:
        "We deliver evidence-based care to manage symptoms, address psychosis and overcome cognitive challenges for a lasting recovery.",
      redirectionPath: "/disorders/schizophrenia-treatment-in-india",
    },
    {
      title: "Personality Disorders",
      description:
        "We address dysfunctional patterns of thinking and behaviour through psychotherapy and personalised clinical programs.",
    },
  ];

  const combained = LeftToRightData.concat(RighttoLeftData);
  const handleMouseEnter = () => settringAnimation(true);
  const handleMouseLeave = () => settringAnimation(false);
  return (
    <ModalMainSectionWrapper
      id="whatWeTreat"
      className="whatWetreat"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <ResponsiveHeaderContainer>
        <Title
          title="Our Treatment Expertise"
          subTitle="Receive evidence-based mental health treatments for acute distress"
        />
      </ResponsiveHeaderContainer>
      <WhatWeTreatContainer>
        <MaxWidthContainer>
          {" "}
          {/* For Web view */}
          <TitleWrapperContainer>
            <HeaderContainer>
              <Title
                title="Our Treatment Expertise"
                subTitle="Receive evidence-based mental health treatments for acute distress"
              />
            </HeaderContainer>
          </TitleWrapperContainer>
          <BodyTreatWrapper>
            <LeftToRightWrapper animate={triggerAnimation}>
              {LeftToRightData.map((item) => (
                <TreatCardContainer
                  key={item.title}
                  // onClick={() =>
                  //   item.redirectionPath && navigate(item.redirectionPath)
                  // }
                  // hasRedirection={!!item.redirectionPath}
                >
                  <TitleTreat
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  />
                  <SpanTreat
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                </TreatCardContainer>
              ))}
            </LeftToRightWrapper>
            <RightToLeftWrapper animate={triggerAnimation}>
              {RighttoLeftData.map((item) => (
                <TreatCardContainer
                  key={item.title}
                  // onClick={() =>
                  //   item.redirectionPath && navigate(item.redirectionPath)
                  // }
                  // hasRedirection={!!item.redirectionPath}
                >
                  <TitleTreat
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  />
                  <SpanTreat
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                </TreatCardContainer>
              ))}
            </RightToLeftWrapper>
            <a
              href="http://patient.sukoonhealth.com/"
              target="_blank"
              rel="canonical"
              onClick={handleBookAppointmentTracking}
            >
              <ViewAllDiv animate={triggerAnimation}>
                <PrimaryLargeButton
                  name="Book Appointment"
                  // onClick={handleClick}
                  id="appoinmentBookModal"
                  className="appoinmentBookModal"
                  type="submit"
                />
              </ViewAllDiv>
            </a>
          </BodyTreatWrapper>
          <ResponsiveBodyWrapper>
            <ResponsiveCardWrapper>
              {combained.map((item) => (
                <div
                  key={item.title}
                  // onClick={() =>
                  //   item.redirectionPath && navigate(item.redirectionPath)
                  // }
                  // className={item.redirectionPath ? "clickable" : ""}
                >
                  <ResponsiveTitleTreat
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  />
                  <ResponsiveSpanTreat
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                </div>
              ))}
            </ResponsiveCardWrapper>
            <ResponsiveCardFooterWrapper>
              <a
                href="http://patient.sukoonhealth.com/"
                target="_blank"
                rel="canonical"
                onClick={handleBookAppointmentTracking}
              >
                <PrimaryLargeButton
                  name="Book Appointment"
                  id="appoinmentBook"
                  className="appoinmentBook"
                  type="submit"
                />
              </a>
            </ResponsiveCardFooterWrapper>
          </ResponsiveBodyWrapper>
        </MaxWidthContainer>
      </WhatWeTreatContainer>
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

export default WhatWeTreat;
