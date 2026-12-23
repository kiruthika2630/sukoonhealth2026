import React, { useEffect, useState } from "react";
import { navigate, Link } from "gatsby";
import {
  HowWeSupportWrapper,
  HowWeSupportContainer,
  TitleWrapperContainer,
  HeaderContainer,
  BodyTreatWrapper,
  TopRowWrapper,
  SupportCardContainer,
  SpanSupport,
  TitleFlexWrapper,
  TitleNumber,
  TitleSupport,
  BottomRowWrapper,
  ViewAllDiv,
  ResponsiveHeaderContainer,
  ResponsiveBodyWrapper,
  ResponsiveCardWrapper,
  ResponsiveCardFooterWrapper,
  ResponsiveSpanSupport,
  ResponsiveTitleSupport,
  modalStyle,
  DescriptionText,
  ListWrapper,
  ListItem,
  BtnWrapper,
  LearnMoreCtaLink,
} from "./style";
import { LEARN_MORE_CLICK_TEXT } from "../../utils/ctaTracking";
import { ViewAllContainer } from "../experts/style";
import Title from "../title";
import { PrimaryLargeButton } from "../../components/button";
import Modal from "react-modal";
import ModalContent from "../ModalContent";
import { MaxWidthContainer } from "../bookAppoinment/style";
import { ModalMainSectionWrapper } from "../ModalContent/modalContentStyle";
import BulletPoint from "../../images/homePage/bullet-point.png";
import CloudinaryImage from "../../components/CloudinaryImage";

function HowWeSupport({
  TopRowData,
  BottomRowData,
  disorderPage,
  title,
  subtitle,
  description,
  learnMoreUrl,
  onLearnMoreClick,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [triggerAnimation, settringAnimation] = React.useState(false);

  const handleClick = React.useCallback(() => {
    setIsModalOpen(true);
  }, []);
  const onCloseModal = React.useCallback(() => {
    setIsModalOpen(false);
  }, []);
  useEffect(() => {
    if (isModalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isModalOpen]);

  const combinedData = TopRowData.concat(BottomRowData);
  const handleMouseEnter = () => settringAnimation(true);
  const handleMouseLeave = () => settringAnimation(false);
  return (
    <ModalMainSectionWrapper
      id="howWeSupport"
      className="howWeSupport"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <ResponsiveHeaderContainer>
        <Title
          title={title}
          subTitle={subtitle}
          disorderPage={disorderPage}
        />
        <DescriptionText>
          {description}
        </DescriptionText>
      </ResponsiveHeaderContainer>
      <HowWeSupportWrapper>
        <HowWeSupportContainer>
          <MaxWidthContainer>
            {" "}
            {/* For Web view */}
            <TitleWrapperContainer>
              <HeaderContainer disorderPage={disorderPage}>
                <Title
                  title={title}
                  subTitle={subtitle}
                  disorderPage={disorderPage}
                />{" "}
                <DescriptionText>
                  {description}
                </DescriptionText>
              </HeaderContainer>
            </TitleWrapperContainer>
            <BodyTreatWrapper>
              <TopRowWrapper animate={triggerAnimation}>
                {TopRowData.map((item) => (
                  <SupportCardContainer
                    key={item.title}
                    onClick={() =>
                      item.redirectionPath && navigate(item.redirectionPath)
                    }
                    hasRedirection={!!item.redirectionPath}
                  >
                    <TitleFlexWrapper>
                      <TitleNumber>{item.sl_no}</TitleNumber>
                      <TitleSupport>{item.title}</TitleSupport>
                    </TitleFlexWrapper>
                    <SpanSupport
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                    <ListWrapper>
                      {item.list.map((listItem) => (
                        <ListItem key={listItem}>
                          <img src={BulletPoint} alt="bullet-points" />
                          {listItem}
                        </ListItem>
                      ))}
                    </ListWrapper>
                  </SupportCardContainer>
                ))}
              </TopRowWrapper>
              <BottomRowWrapper animate={triggerAnimation}>
                {BottomRowData.map((item) => (
                  <SupportCardContainer
                    key={item.title}
                    onClick={() =>
                      item.redirectionPath && navigate(item.redirectionPath)
                    }
                    hasRedirection={!!item.redirectionPath}
                  >
                    <TitleFlexWrapper>
                      <TitleNumber>{item.sl_no}</TitleNumber>
                      <TitleSupport>{item.title}</TitleSupport>
                    </TitleFlexWrapper>
                    <SpanSupport
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                    <ListWrapper>
                      {item.list.map((listItem) => (
                        <ListItem key={listItem}>
                          <img src={BulletPoint} alt="bullet-points" />
                          {listItem}
                        </ListItem>
                      ))}
                    </ListWrapper>
                  </SupportCardContainer>
                ))}
              </BottomRowWrapper>
              {disorderPage && learnMoreUrl && (
                <BtnWrapper>
                  <LearnMoreCtaLink
                    href={learnMoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="learnMoreCta"
                    className="learnMoreCta"
                    onClick={onLearnMoreClick}
                  >
                    {LEARN_MORE_CLICK_TEXT}
                  </LearnMoreCtaLink>
                </BtnWrapper>
              )}
              {/* <a
              href="http://patient.sukoonhealth.com/"
              target="_blank"
              rel="canonical"
            >
              <ViewAllDiv animate={triggerAnimation}>
                <PrimaryLargeButton
                  name="Book Appointment"
                  id="appoinmentBookModal"
                  className="appoinmentBookModal"
                  type="submit"
                />
              </ViewAllDiv>
            </a> */}
              {/* <ViewAllContainer disorderPage={disorderPage}>
                <Link to="">
                  Learn More &nbsp;
                  <CloudinaryImage
                    alt="viewall"
                    src="../../newDesignImages/homepage/back_black.svg"
                  />
                </Link>
              </ViewAllContainer> */}
            </BodyTreatWrapper>
            <ResponsiveBodyWrapper>
              <ResponsiveCardWrapper>
                {combinedData.map((item) => (
                  <div
                    key={item.title}
                    onClick={() =>
                      item.redirectionPath && navigate(item.redirectionPath)
                    }
                    className={item.redirectionPath ? "clickable" : ""}
                  >
                    <TitleFlexWrapper>
                      <TitleNumber>{item.sl_no}</TitleNumber>
                      <ResponsiveTitleSupport>
                        {item.title}
                      </ResponsiveTitleSupport>
                    </TitleFlexWrapper>

                    <ResponsiveSpanSupport
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                    <ListWrapper>
                      {item.list.map((listItem) => (
                        <ListItem key={listItem}>
                          <img src={BulletPoint} alt="bullet-points" />
                          {listItem}
                        </ListItem>
                      ))}
                    </ListWrapper>
                  </div>
                ))}
              </ResponsiveCardWrapper>
              {/* <ResponsiveCardFooterWrapper>
              <a
                href="http://patient.sukoonhealth.com/"
                target="_blank"
                rel="canonical"
              >
                <PrimaryLargeButton
                  name="Book Appointment"
                  onClick={handleClick}
                  id="appoinmentBook"
                  className="appoinmentBook"
                  type="submit"
                />
              </a>
            </ResponsiveCardFooterWrapper> */}
            </ResponsiveBodyWrapper>
            {disorderPage && learnMoreUrl && (
              <BtnWrapper $mobileOnly>
                <LearnMoreCtaLink
                  href={learnMoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="learnMoreCtaMobile"
                  className="learnMoreCta"
                  onClick={onLearnMoreClick}
                >
                  {LEARN_MORE_CLICK_TEXT}
                </LearnMoreCtaLink>
              </BtnWrapper>
            )}
          </MaxWidthContainer>
        </HowWeSupportContainer>
        {/* <ViewAllContainer
          disorderPage={disorderPage}
          className={disorderPage ? "mobile-view-btn" : ""}
        >
          <Link to="">Learn More &nbsp;</Link>
        </ViewAllContainer> */}
      </HowWeSupportWrapper>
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

export default HowWeSupport;
