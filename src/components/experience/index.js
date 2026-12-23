import React, { useCallback, useRef, useState } from "react";
import FaclityPageTextCard from "../textCard";
import {
  ExperienceSectionWrapper,
  RoomSuitesSectionWrapper,
  TabsSection,
  SingleTab,
  ServicesGridSection,
  SingleServiceText,
  ServiceText,
  ImageContainer,
  RoomSectionMainWrapper,
  RoomsTitleWrapper,
  ResponsiveImageGridSection,
  ArrowandDotWrapper,
  ExperienceSliderArrow,
  ExperienceCustomArrow,
  ExperienceDotItem,
  ExperienceDotWrapper,
  ExperienceArrowDots,
  ExperienceIndexWrapper,
  ExperienceSingleArrow,
  ExperienceRightArrow,
  RoomSuitesDotContainer,
  RoomSuitesWebWrapper,
  RoomSuitesRespWrapper,
} from "./experienceSectionStyle";
import {
  SingleSectionWrapper,
  TabsSectionWrapper,
} from "../../styles/homePageStyle";
import Tabs from "../tabs";
import Title from "../../newDesignComponents/title";
import {
  bengaluruRoomSectionData,
  hyderabadRoomSectionData,
  roomChhatarpurData,
  roomSectionData,
} from "../facilitiesCommon/arrayCommonData";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ResponsiveLeftArrow from "../../images/facilities/responsive_leftArrow.svg";
import ResponsiveRightArrow from "../../images/facilities/rooms&suites_rightArrow.svg";
import { TestmonialDotItem } from "../../newDesignComponents/ourTestimonials/ourTestimonialStyle";
import WebRoomsCarousel from "./webRoomsCarousel";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";
import ChhatarpurRecovery from "../chhatarpurRecovery";
import DailyRoutineComponent from "../dailyRoutine";
import FacilitiesServices from "../facilitiesServices";
import RevolutionaryComp from "../../newDesignComponents/revolutionary";
import D2Rpdf from "../../newDesignImages/pdf/d2r.pdf";

export default function ExperienceSection(props) {
  const {
    title,
    tabIndex,
    tabsMainArray,
    forGurugen,
    TeamHandletab,
    showButton,
    newDesign,
    variableFacilities,
  } = props;
  const [textCard] = React.useState({
    title: "Experience Sukoon",
  });
  const [activeTab, setActiveTab] = React.useState(
    title === "Chhatarpur"
      ? roomChhatarpurData[0]
      : title === "Bengaluru"
      ? bengaluruRoomSectionData[0]
      : title === "Hyderabad"
      ? hyderabadRoomSectionData[0]
      : roomSectionData[0]
  );
  const [showRestOfComponents, setShowRestOfComponents] = React.useState(true);

  const commonCard = {
    Gurgaon: {
      description:
        "You shouldn’t have to travel far for world-class mental healthcare. Sukoon’s NABH-accredited hospital in Gurgaon brings UK-trained psychiatrists, multidisciplinary care, and our evidence-based A2R+ recovery model closer to home.<br/><br/>With 85,000+ people treated across Sukoon, you’re in experienced hands.",
    },
    Bengaluru: {
      description:
        "Your health and safety are our top priorities. Our thoughtfully designed spaces and compassionate nurses create a safe, private, and nurturing environment for your recovery. Our psychiatric hospital in Bengaluru has spacious activity areas, outdoor spaces, and fitness studios to aid in both mental and physical recovery.",
    },
    Hyderabad: {
      description:
        "Some weeks cannot be managed at home. Sleep stops. Eating stops. Reality shifts. Risk rises. That is when Sukoon’s NABH-accredited psychiatric hospital in Hyderabad offers expert care, close to home.<br/><br/>With UK-trained psychiatrists, multidisciplinary care, and 85,000+ people treated, you’re in experienced hands.",
    },
    Chhatarpur: {
      description: `Welcome to our Drug & Alcohol Rehabilitation Centre in Chhatarpur, New Delhi - a state-of-the-art rehab facility scientifically designed to help individuals recover from alcohol and drug addiction with compassion, dignity, and expert care.`,
      linkDescription: "",
      subDescription: "",
      link: "",
    },
    Delhi: {
      description: ` Our evidence-based treatments, private facilities, and multidisciplinary team of professionals ensure that you get the proper care for your mental health concerns. `,
      linkDescription: "",
      subDescription: "",
      link: "",
    },
  };

  const textCardObj = {
    Gurgaon: {
      title: "Psychiatric Care in Gurgaon, Built to a Global Standard",
      description: `You shouldn’t have to travel far for world-class mental healthcare. Sukoon’s NABH-accredited hospital in Gurgaon brings UK-trained psychiatrists, multidisciplinary care, and our evidence-based A2R+ recovery model closer to home.<br/><br/>With 85,000+ people treated across Sukoon, you’re in experienced hands.`,
    },
    Bengaluru: {
      title: "When Outpatient Care Is No Longer Enough",
      description: "Some weeks cannot be managed at home. Sleep stops. Eating stops. Reality shifts. Risk rises. That is when our psychiatric hospital in Bangalore becomes the right next step. Not a last resort. The clinically correct one.<br/><br/>Our psychiatric hospital in Bangalore assesses admissions the same day.",
    },
    Hyderabad: {
      title: "When Outpatient Care Is No Longer Enough",
      description: `Some weeks cannot be managed at home. Sleep stops. Eating stops. Reality shifts. Risk rises. That is when Sukoon’s NABH-accredited psychiatric hospital in Hyderabad offers expert care, close to home.<br/><br/>With UK-trained psychiatrists, multidisciplinary care, and 85,000+ people treated, you’re in experienced hands.`,
    },
  };

  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);
  const [indexData, setIndexData] = useState(0);
  const [tabs, setTabs] = useState(
    title === "Bengaluru"
      ? bengaluruRoomSectionData
      : title === "Hyderabad"
      ? hyderabadRoomSectionData
      : title === "Chhatarpur"
      ? roomChhatarpurData
      : roomSectionData
  );

  const activeTabRef = React.useRef(null);

  // React.useEffect(() => {
  //   if (activeTabRef.current) {
  //     activeTabRef.current.scrollIntoView({
  //       behavior: "smooth",
  //       block: "nearest",
  //     });
  //   }
  // }, [activeTab]);

  const onChangeTab = (obj) => {
    setActiveTab(obj);
    setTabs((prevTabs) => {
      const tabIndex = prevTabs.findIndex((tab) => tab.name === obj.name);
      if (tabIndex > -1) {
        const newTabs = [...prevTabs];
        const [removedTab] = newTabs.splice(tabIndex, 1);
        newTabs.unshift(removedTab);
        return newTabs;
      }
      return prevTabs;
    });
    setTimeout(() => {
      if (activeTabRef.current) {
        activeTabRef.current.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "start",
        });
      }
    }, 100);
  };

  const settings = {
    ref: sliderRef,
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0%",
    autoplay: false,
    autoplaySpeed: 3000,
    customPaging: function (i) {
      return <TestmonialDotItem active={i === activeSlide} />;
    },
    beforeChange: (current, next) => {
      setActiveSlide(next);
    },
    responsive: [
      {
        breakpoint: 1025,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "0%",
          autoplay: false,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "0%",
          autoplay: false,
        },
      },
    ],
  };

  const handlePrevArrowClick = useCallback(() => {
    sliderRef.current.slickPrev();
  }, [activeSlide, sliderRef]);

  const handleNextArrowClick = useCallback(() => {
    sliderRef.current.slickNext();
  }, [activeSlide, activeTab?.webImages.length, sliderRef]);

  const handleDotClick = useCallback(
    (index) => {
      if (sliderRef.current) {
        sliderRef.current.slickGoTo(index);
      }
    },
    [sliderRef]
  );

  const generateDotClickHandler = useCallback(
    (index) => {
      return () => {
        handleDotClick(index);
      };
    },
    [handleDotClick]
  );
  const roomSection =
    title === "Bengaluru"
      ? bengaluruRoomSectionData
      : title === "Hyderabad"
      ? hyderabadRoomSectionData
      : roomSectionData;
  React.useEffect(() => {
    setIndexData(activeSlide);
  }, [activeSlide]);

  React.useEffect(() => {
    const handleScroll = () => {
      const threshold = 400;
      if (window.scrollY > threshold) {
        setShowRestOfComponents(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <ExperienceSectionWrapper title={title}>
      <MaxWidthContainer>
        {title === "Gurgaon" ||
        title === "Bengaluru" ||
        title === "Hyderabad" ? (
          <>
            <FaclityPageTextCard
              title={textCardObj[title].title}
              description={textCardObj[title].description}
              hyperlink
            />
            {title === "Bengaluru" && <><Title title="Explore our State-of-the-Art Psychiatric Facility" /><Title title="An Environment Built for Comfortable Recovery" headingTag="h3" subTitle="Recovery is supported not only by treatment but also by the environment in which it takes place. Our psychiatric hospital in Bangalore features a luxurious setting that combines comfortable living spaces with reflection and rehabilitation." /></>}
            {title === "Hyderabad" && <><Title title="Explore our State-of-the-Art Psychiatric Facility" /><Title title="An Environment Built for Comfortable Recovery" headingTag="h3" subTitle="Our psychiatric hospital in Hyderabad features a considered setting that combines comfortable living spaces with room for reflection." /></>}
            <TabsSectionWrapper
              tabIndex={tabIndex}
              forGurugen={forGurugen}
            >
              <Tabs
                tabsArray={tabsMainArray}
                showButton={showButton}
                gettabId={TeamHandletab}
                newDesign={newDesign}
              />
            </TabsSectionWrapper>
            <SingleSectionWrapper
              id="services"
              margin="0"
              responsiveMargin="0rem 0 1rem 0"
            >
              <FacilitiesServices
                facilitieslist={variableFacilities}
                pageTitle={title}
                serviceHeader={
                  title === "Gurgaon" ? "Recovery is shaped by treatment, but also by the room a person wakes up in. Our psychiatric hospital in Gurgaon is built to feel like a considered place to recover, not a ward." : title === "Chhatarpur"
                    ? `At our rehab centre in Delhi, we provide evidence-based treatments for addiction. Depending on your initial consultation, our multi-disciplinary team of psychiatrists, psychologists, therapists, and develop a personalised treatment plan. Our clinicians are supported by compassionate nurses who ensure round the clock care.`
                    : title === "Delhi"
                    ? `At Sukoon Centres for Psychiatric Care and Mental Health, we provide evidence-based, holistic treatments for all mental health concerns. Depending on your needs, our multidisciplinary team of psychologists, therapists and psychiatrists in Delhi create a personalised plan of action consisting of short-term and long-term mental health services to help you recover with time.`
                    : title === "Hyderabad"
                    ? `The Sukoon Psychiatry Centre provides evidence-based treatments for all mental health concerns. Depending on your needs, our experienced team of psychologists, occupational therapists, social workers, and the psychiatrists in Hyderabad create personalised plans comprising short-term and long-term mental health services. <br/>Our advanced treatment options also include rTMS treatment, a non-invasive therapy for individuals with treatment-resistant depression and other mental health conditions.`
                    : `The Sukoon Psychiatry Centres provides evidence-based treatments for all mental health concerns. Depending on your needs, our experienced team of psychiatrists, psychologists, occupational therapists, and social workers create personalised plans comprising short-term and long-term mental health services to help you recover with time.`
                }
              />
            </SingleSectionWrapper>{" "}
            {showRestOfComponents && (
              <>
                <SingleSectionWrapper margin="0" responsiveMargin="0">
                  <RoomSectionMainWrapper
                    id="roomSuites"
                    margin="0"
                    responsiveMargin="0"
                  >
                    <Title
                      headerColor="#272727"
                      title={title === "Gurgaon" ? "Rooms And Suites" : "Rooms & Suites"}
                      headingTag={["Gurgaon", "Bengaluru", "Hyderabad"].includes(title) ? "h3" : undefined}
                      subTitle={
                        title === "Bengaluru" ? "Our drug & alcohol rehabilitation centre in India offers single-occupancy rooms with airy windows overlooking peaceful gardens, walk-in showers, Italian marble flooring, and ample closet space." : title === "Gurgaon" ? "Sukoon's psychiatric hospital in Gurgaon offers single-occupancy rooms with airy windows, walk-in showers and ample closet space.<br/><br/>Each room is designed in accordance with the <a href='https://www.psychiatry.org/' style='color:#17443e;text-decoration:underline'>American Psychiatric Association</a> guidelines and provides round-the-clock nursing care." : title === "Hyderabad"
                          ? "Our recovery centre offers single-occupancy rooms with airy windows overlooking peaceful gardens, walk-in showers, and ample closet space.<br/><br/>Each room is designed in accordance with the <a href='https://www.psychiatry.org/' style='color:#17443e;text-decoration:underline'>American Psychiatric Association</a> guidelines and provides round-the-clock nursing care."
                          : "At Sukoon Psychiatry Centres, all rooms are single-occupancy with private balconies, smart TVs, wooden flooring, lounge seating, and ensuite bathrooms to enhance recovery. Your loved ones are more than welcome to stay with you. Each room also has advanced self harm preventing systems as per the <a href='https://www.psychiatry.org/' target='_blank'  rel='nofollow'>American Psychiatry Association</a> guidelines."
                      }
                      mobResponsiveFont="24px"
                    />
                    {title === "Bengaluru" && <div style={{marginTop:"16px"}}><Title subTitle="Each room is designed in accordance with the <a href='https://www.psychiatry.org/'>American Psychiatric Association</a> guidelines and provides round-the-clock nursing care." /></div>}
                    <RoomSuitesSectionWrapper>
                      <RoomSuitesWebWrapper>
                        <TabsSection newDesign carouselTab>
                          {roomSection.map((tab) => (
                            <SingleTab
                              active={activeTab && activeTab.name === tab.name}
                              onClick={() => onChangeTab(tab)}
                              key={tab.name}
                              carouselTab
                            >
                              {tab.name}
                            </SingleTab>
                          ))}
                        </TabsSection>
                      </RoomSuitesWebWrapper>
                      <RoomSuitesRespWrapper>
                        <TabsSection newDesign carouselTab>
                          {tabs.map((tab) => (
                            <SingleTab
                              ref={
                                activeTab && activeTab.name === tab.name
                                  ? (node) => (activeTabRef.current = node)
                                  : null
                              }
                              active={activeTab && activeTab.name === tab.name}
                              onClick={() => onChangeTab(tab)}
                              key={tab.name}
                              carouselTab
                            >
                              {tab.name}
                            </SingleTab>
                          ))}
                        </TabsSection>
                      </RoomSuitesRespWrapper>

                      <WebRoomsCarousel activeTab={activeTab} />
                      <ResponsiveImageGridSection>
                        <Slider {...settings}>
                          {activeTab ? (
                            activeTab.responsiveImage.map((image) => (
                              <ImageContainer
                                width={image.width}
                                key={image.url}
                                responsiveWidth={image.responsiveWidth}
                              >
                                <img
                                  src={image.url}
                                  height={image.height}
                                  alt={image.altText}
                                />
                              </ImageContainer>
                            ))
                          ) : (
                            <div></div>
                          )}
                        </Slider>
                        <ArrowandDotWrapper>
                          <RoomSuitesDotContainer>
                            <ExperienceIndexWrapper
                              firstIndex={indexData === activeSlide}
                            >
                              {indexData === activeSlide &&
                                (indexData + 1).toString().padStart(2, "0")}
                            </ExperienceIndexWrapper>
                            <ExperienceArrowDots>
                              {activeTab?.webImages?.map((_, index) => (
                                <>
                                  <ExperienceDotWrapper
                                    key={_.title}
                                    onClick={generateDotClickHandler(index)}
                                  >
                                    <ExperienceDotItem
                                      active={activeSlide === index}
                                    />
                                  </ExperienceDotWrapper>
                                  {activeTab?.webImages?.length > 1 ? (
                                    <ExperienceIndexWrapper
                                      lastIndex={
                                        index ===
                                        activeTab?.webImages?.length - 1
                                      }
                                    >
                                      {index ===
                                        activeTab?.webImages?.length - 1 &&
                                        activeTab?.webImages?.length
                                          .toString()
                                          .padStart(2, "0")}
                                    </ExperienceIndexWrapper>
                                  ) : null}
                                </>
                              ))}
                            </ExperienceArrowDots>
                          </RoomSuitesDotContainer>
                          <ExperienceSliderArrow>
                            <ExperienceCustomArrow>
                              <ExperienceSingleArrow
                                onClick={handlePrevArrowClick}
                                active={sliderRef.current && activeSlide > 0}
                              >
                                <img
                                  src={ResponsiveLeftArrow}
                                  alt="left-arrow"
                                  preload="true"
                                />
                              </ExperienceSingleArrow>

                              <ExperienceRightArrow
                                onClick={handleNextArrowClick}
                                active={
                                  activeSlide < activeTab.webImages.length &&
                                  activeSlide !== activeTab.webImages.length - 1
                                }
                              >
                                <img
                                  src={ResponsiveRightArrow}
                                  alt="right-arrow"
                                  preload="true"
                                />
                              </ExperienceRightArrow>
                            </ExperienceCustomArrow>
                          </ExperienceSliderArrow>
                        </ArrowandDotWrapper>
                      </ResponsiveImageGridSection>
                      <RoomsTitleWrapper>
                        {activeTab
                          ? activeTab.titleArray.map((heading, index) => (
                              <h5 key={index}>{heading.title}</h5>
                            ))
                          : ""}
                      </RoomsTitleWrapper>
                      <ServicesGridSection>
                        {activeTab ? (
                          activeTab.servives.map((service) => (
                            <SingleServiceText key={service}>
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <circle
                                  cx="8"
                                  cy="8"
                                  r="5"
                                  stroke="#13443E"
                                  strokeWidth="6"
                                />
                              </svg>
                              <ServiceText>{service}</ServiceText>
                            </SingleServiceText>
                          ))
                        ) : (
                          <div></div>
                        )}{" "}
                      </ServicesGridSection>
                    </RoomSuitesSectionWrapper>
                  </RoomSectionMainWrapper>
                </SingleSectionWrapper>
              </>
            )}
          </>
        ) : (
          <>
            <FaclityPageTextCard
              title={title === "Chhatarpur" ? "Come, Find Your Way Back To Yourself" : textCard.title}
              description={commonCard[title].description}
              linkDescription={commonCard[title].linkDescription}
              hrefLink={commonCard[title].link}
              subDescription={commonCard[title].subDescription}
              facilityhead
            />
            {title === "Chhatarpur" ? null : (
              <TabsSectionWrapper
                tabIndex={tabIndex}
                forGurugen={title === "Chhatarpur" ? false : true}
              >
                <Tabs
                  tabsArray={tabsMainArray}
                  showButton
                  gettabId={TeamHandletab}
                  facilityhead
                  title={title}
                />
              </TabsSectionWrapper>
            )}
            {showRestOfComponents && (
              <>
                <SingleSectionWrapper
                  id="services"
                  margin="0"
                  responsiveMargin="0rem 0 1rem 0"
                >
                  <FacilitiesServices
                    facilitieslist={variableFacilities}
                    pageTitle={title}
                    serviceHeader={
                      title === "Chhatarpur"
                        ? `At our rehab centre in Delhi, we provide evidence-based treatments for addiction. Depending on your initial consultation, our multi-disciplinary team of psychiatrists, psychologists, therapists, and develop a personalised treatment plan. Our clinicians are supported by compassionate nurses who ensure round the clock care.`
                        : title === "Delhi"
                        ? `At Sukoon Centres for Psychiatric Care and Mental Health, we provide evidence-based, holistic treatments for all mental health concerns. Depending on your needs, our multidisciplinary team of psychologists, therapists and psychiatrists in Delhi create a personalised plan of action consisting of short-term and long-term mental health services to help you recover with time.`
                        : `The Sukoon Psychiatry Centres provides evidence-based treatments for all mental health concerns. Depending on your needs, our experienced team of psychiatrists, psychologists, occupational therapists, and social workers create personalised plans comprising short-term and long-term mental health services to help you recover with time.`
                    }
                  />
                </SingleSectionWrapper>
                {title === "Chhatarpur" && (
                  <>
                    <RevolutionaryComp
                      title="Introducing the Evidence-Based D2R+ Treatment Model"
                      subtitle="A Structured Pathway to Relapse-Free Recovery<br/><br/>Developed by our multidisciplinary team, the D2R+ Recovery Model combines evidence-based treatment to help individuals build the foundations for a relapse-free life.<br/><br/>The D2R+ model guides every individual through recovery, step by step."
                      noPaddingProp
                      pdfUrl={D2Rpdf}
                    />
                    <SingleSectionWrapper id="weeklyRoutine" margin="1.5rem 0 0" responsiveMargin="1rem 0 0">
                      <ChhatarpurRecovery />
                    </SingleSectionWrapper>
                    <SingleSectionWrapper
                      margin="1rem 0 0 0"
                      responsiveMargin="0"
                    >
                      <DailyRoutineComponent customTitle="Finding a way forward through structure" customSubtitle="Life at our rehabilitation centre is thoughtfully structured to build the habits that support long-term recovery - from morning movement to evening reflection." />
                    </SingleSectionWrapper>
                  </>
                )}
                {title === "Chhatarpur" && (
                  <>
                    <Title title="Explore our State-of-the-Art Rehab Facility" />
                    <h3>An Environment Built for Comfortable Rehab and Recovery</h3>
                    <Title subTitle="Recovery depends not only on treatment but also on the environment where it happens. Our drug rehabilitation centre in Chhatarpur offers a luxurious setting that combines comfortable living spaces with space for reflection and recovery." />
                    <TabsSectionWrapper
                      tabIndex={tabIndex}
                      forGurugen={title === "Chhatarpur" ? false : true}
                    >
                      <Tabs
                        tabsArray={tabsMainArray}
                        showButton
                        gettabId={TeamHandletab}
                        facilityhead
                        title={title}
                      />
                    </TabsSectionWrapper>
                    <SingleSectionWrapper
                      id="roomSuites"
                      margin="0"
                      responsiveMargin="0"
                    >
                      <RoomSectionMainWrapper>
                        <Title
                          headerColor="#272727"
                          title="Rooms & Suites"
                          subTitle="Our drug & alcohol rehabilitation centre in India offers single-occupancy rooms with airy windows overlooking peaceful gardens, walk-in showers, Italian marble flooring, and ample closet space.<br/><br/>Each room is designed in accordance with the <a href='https://www.psychiatry.org/' target='_blank' rel='noopener noreferrer'>American Psychiatric Association</a> guidelines and provides round-the-clock nursing care."
                        />
                        <RoomSuitesSectionWrapper>
                          <RoomSuitesWebWrapper>
                            {" "}
                            <TabsSection newDesign carouselTab>
                              {roomChhatarpurData.map((tab) => (
                                <SingleTab
                                  active={
                                    activeTab && activeTab.name === tab.name
                                  }
                                  onClick={() => onChangeTab(tab)}
                                  key={tab.name}
                                  carouselTab
                                  chhatarpurRooms
                                  minWidth={tab.minWidth}
                                >
                                  {tab.name}
                                </SingleTab>
                              ))}
                            </TabsSection>
                          </RoomSuitesWebWrapper>
                          <RoomSuitesRespWrapper>
                            <TabsSection newDesign carouselTab>
                              {tabs.map((tab) => (
                                <SingleTab
                                  active={
                                    activeTab && activeTab.name === tab.name
                                  }
                                  ref={
                                    activeTab && activeTab.name === tab.name
                                      ? (node) => (activeTabRef.current = node)
                                      : null
                                  }
                                  onClick={() => onChangeTab(tab)}
                                  key={tab.name}
                                  carouselTab
                                  chhatarpurRooms
                                  minWidth={tab.minWidth}
                                >
                                  {tab.name}
                                </SingleTab>
                              ))}
                            </TabsSection>
                          </RoomSuitesRespWrapper>

                          <WebRoomsCarousel activeTab={activeTab} />
                          <ResponsiveImageGridSection>
                            <Slider {...settings}>
                              {activeTab ? (
                                activeTab?.responsiveImage?.map((image) => (
                                  <ImageContainer
                                    width={image.width}
                                    key={image.url}
                                    responsiveWidth={image.responsiveWidth}
                                  >
                                    <img
                                      src={image.url}
                                      height={image.height}
                                      alt={image.altText}
                                    />
                                  </ImageContainer>
                                ))
                              ) : (
                                <div></div>
                              )}
                            </Slider>
                            <ArrowandDotWrapper>
                              <RoomSuitesDotContainer>
                                <ExperienceIndexWrapper
                                  firstIndex={indexData === activeSlide}
                                >
                                  {indexData === activeSlide &&
                                    (indexData + 1).toString().padStart(2, "0")}
                                </ExperienceIndexWrapper>
                                <ExperienceArrowDots>
                                  {activeTab?.webImages?.map((_, index) => (
                                    <>
                                      <ExperienceDotWrapper
                                        key={_.title}
                                        onClick={generateDotClickHandler(index)}
                                      >
                                        <ExperienceDotItem
                                          active={activeSlide === index}
                                        />
                                      </ExperienceDotWrapper>
                                      {activeTab?.webImages?.length > 1 ? (
                                        <ExperienceIndexWrapper
                                          lastIndex={
                                            index ===
                                            activeTab?.webImages?.length - 1
                                          }
                                        >
                                          {index ===
                                            activeTab?.webImages?.length - 1 &&
                                            activeTab?.webImages?.length
                                              .toString()
                                              .padStart(2, "0")}
                                        </ExperienceIndexWrapper>
                                      ) : null}
                                    </>
                                  ))}
                                </ExperienceArrowDots>
                              </RoomSuitesDotContainer>
                              <ExperienceSliderArrow>
                                <ExperienceCustomArrow>
                                  <ExperienceSingleArrow
                                    onClick={handlePrevArrowClick}
                                    active={
                                      sliderRef.current && activeSlide > 0
                                    }
                                  >
                                    <img
                                      src={ResponsiveLeftArrow}
                                      alt="left-arrow"
                                      preload="true"
                                    />
                                  </ExperienceSingleArrow>

                                  <ExperienceRightArrow
                                    onClick={handleNextArrowClick}
                                    active={
                                      activeSlide <
                                        activeTab.webImages.length &&
                                      activeSlide !==
                                        activeTab.webImages.length - 1
                                    }
                                  >
                                    <img
                                      src={ResponsiveRightArrow}
                                      alt="right-arrow"
                                    />
                                  </ExperienceRightArrow>
                                </ExperienceCustomArrow>
                              </ExperienceSliderArrow>
                            </ArrowandDotWrapper>
                          </ResponsiveImageGridSection>
                          <RoomsTitleWrapper>
                            {activeTab
                              ? activeTab.titleArray.map((heading, index) => (
                                  <h5 key={index}>{heading.title}</h5>
                                ))
                              : ""}
                          </RoomsTitleWrapper>
                          <ServicesGridSection>
                            {activeTab ? (
                              activeTab.servives.map((service) => (
                                <SingleServiceText key={service}>
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <circle
                                      cx="8"
                                      cy="8"
                                      r="5"
                                      stroke="#13443E"
                                      strokeWidth="6"
                                    />
                                  </svg>
                                  <ServiceText>{service}</ServiceText>
                                </SingleServiceText>
                              ))
                            ) : (
                              <div></div>
                            )}{" "}
                          </ServicesGridSection>
                        </RoomSuitesSectionWrapper>
                      </RoomSectionMainWrapper>
                    </SingleSectionWrapper>
                  </>
                )}
              </>
            )}
          </>
        )}
      </MaxWidthContainer>
    </ExperienceSectionWrapper>
  );
}
