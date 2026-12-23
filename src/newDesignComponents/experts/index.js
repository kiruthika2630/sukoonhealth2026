import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Title, { SubTitle } from "../title";
import { PrimaryLargeButton } from "../../components/button";
import Doctor from "../doctorsCard";
import { Link, useStaticQuery, graphql } from "gatsby";
import { useLocation } from "@reach/router";
import { ModalMainSectionWrapper } from "../ModalContent/modalContentStyle";
import {
  ExpertsContainer,
  ExpertsHeaderWrapper,
  BtnWrapper,
  TitleContainer,
  TabWrapper,
  TabContentsContainer,
  ViewAllContainer,
  ResponsiveDoctorFooter,
  modalStyle,
  ExpertsCustomArrow,
  ExpertsLeftArrow,
  ExpertsRightArrow,
  ExpertSliderArrow,
  ExpertsWebTabWrapper,
  ExpertsRespTabWrapper,
} from "./style";
import Modal from "react-modal";
import ModalContent from "../ModalContent";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CloudinaryImage from "../../components/CloudinaryImage";
import { trackCtaClick } from "../../utils/ctaTracking";
import useHasMounted from "../../utils/useHasMounted";

function resolveExpertsPath(pathname = "") {
  let path = pathname;
  if (path === "/rehabilitation-centre-in-delhi/")
    path = "sukoon-recovery-centre-chhatarpur";
  if (
    path === "/psychiatric-hospital-in-Gurgaon/" ||
    path === "/psychiatric-hospital-in-gurgaon/"
  )
    path = "sukoon-psychiatry-centre-gurgaon";
  if (path === "/psychiatrist-in-delhi/")
    path = "sukoon-centre-for-mental-health-delhi";
  if (
    path === "/psychiatrist-bengaluru/" ||
    path === "/psychiatric-hospital-in-bengaluru/"
  )
    path = "sukoon-psychiatry-centre-bengaluru";
  if (
    path === "/psychiatrist-hyderabad/" ||
    path === "/psychiatric-hospital-in-hyderabad/"
  )
    path = "psychiatrist-hyderabad";
  return path;
}

function Experts(props) {
  const [tabSelected, setTabSelected] = useState("psychiatrist");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCarouselBeingSwiped, setIsCarouselBeingSwiped] = useState(false);
  const sliderRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const {
    subTitle,
    newHomePage,
    locationProp,
    disorderSlug,
    disorderPage,
    h3Subtitle,
    gurgaonHeading,
    selectedDoctorSlugs = [],
  } = props;
  const location = useLocation();
  const path = resolveExpertsPath(location?.pathname || "");
  const hasMounted = useHasMounted();
  const multidisciplinaryTeamList = useStaticQuery(graphql`
    query MyExpertsQuery {
      allStrapiTeamMember {
        nodes {
          bio
          createdAt
          title
          profile {
            url
          }
          publishedAt
          rank
          qualification
          designation
          specialisation
          experience
          strapi_id
          locations {
            Slug
          }
          multidisciplinary_team {
            Slug
          }
          url
          Slug
          book_appoinment
        }
      }
      allStrapiMultidisciplinaryTeam {
        nodes {
          id
          Team
          Slug
          createdAt
          rank
          strapi_id
        }
      }
    }
  `);

  const showAlcoholJourneyNote =
    disorderSlug === "your-journey-beyond-alcohol-addiction-starts-today";

  const baseDoctorList = useMemo(() => {
    const allDoctors = [
      ...multidisciplinaryTeamList.allStrapiTeamMember.nodes,
    ];
    if (
      path === "/" ||
      path === "/our-doctors/" ||
      path === "/international-patient-services/"
    ) {
      return allDoctors;
    }
    if (
      path.startsWith("/disorders/") ||
      path.startsWith("/disorder/") ||
      path.startsWith("/disorder-location/")
    ) {
      if (selectedDoctorSlugs && selectedDoctorSlugs.length > 0) {
        const slugSet = new Set(selectedDoctorSlugs);
        return allDoctors.filter((doctor) => slugSet.has(doctor.Slug));
      }
      return allDoctors;
    }
    return allDoctors.filter((item) =>
      item.locations?.some((locationItem) => locationItem.Slug === path)
    );
  }, [
    multidisciplinaryTeamList.allStrapiTeamMember.nodes,
    path,
    selectedDoctorSlugs,
  ]);

  const tabData = useMemo(() => {
    const uniqueSlugs = Array.from(
      new Set(
        baseDoctorList
          .map((tab) => tab.multidisciplinary_team?.Slug)
          .filter(Boolean)
      )
    );
    const tabs = multidisciplinaryTeamList.allStrapiMultidisciplinaryTeam.nodes;
    return tabs.filter((tab) => uniqueSlugs.includes(tab.Slug));
  }, [
    baseDoctorList,
    multidisciplinaryTeamList.allStrapiMultidisciplinaryTeam.nodes,
  ]);

  const docList = useMemo(
    () =>
      baseDoctorList.filter(
        (item) => item.multidisciplinary_team?.Slug === tabSelected
      ),
    [baseDoctorList, tabSelected]
  );

  const handleClick = useCallback(() => {
    setIsModalOpen(true);
  }, []);
  const onCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);
  const handleExpertsBookAppointmentClick = useCallback(() => {
    trackCtaClick({
      ctaName: "Book Appointment",
      ctaLocation: "experts_section",
      destination: "http://patient.sukoonhealth.com/",
    });
  }, []);
  const handleExpertsFooterBookAppointmentClick = useCallback(() => {
    trackCtaClick({
      ctaName: "Book Appointment",
      ctaLocation: "experts_section_footer",
      destination: "book_appointment_modal",
    });
    handleClick();
  }, [handleClick]);

  useEffect(() => {
    if (isModalOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isModalOpen]);

  const handleTabChange = useCallback(() => {
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(0);
    }
  }, []);

  const handleTabChangeFunction = useCallback(
    (activeKey) => {
      return () => {
        setTabSelected(activeKey);
        handleTabChange();
        const selectedTab = document.querySelector(
          `[data-slug="${activeKey}"]`
        );
        setTimeout(() => {
          selectedTab.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "nearest",
          });
        }, 10);
      };
    },
    [handleTabChange]
  );

  const settings = {
    ref: sliderRef,
    dots: false,
    arrows: false,
    infinite: docList.length > 10 ? true : false,
    slidesToShow: 4,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: "0%",
    autoplay: false,
    swipeToSlide: true,
    focusOnSelect: false,
    keyboard: true,
    afterChange: (currentSlide) => {
      if (sliderRef.current) {
        sliderRef.current.slickGoTo(currentSlide);
      }
    },
    beforeChange: (current, next) => {
      setActiveSlide(next);
    },
    responsive: [
      {
        breakpoint: 1381,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0%",
          autoplay: false,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0%",
          autoplay: false,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0%",
          autoplay: false,
        },
      },
      {
        breakpoint: 769,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0%",
          autoplay: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1.45,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0%",
          autoplay: false,
          infinite: false,
        },
      },
      {
        breakpoint: 390,
        settings: {
          slidesToShow: 1.25,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0%",
          autoplay: false,
          infinite: false,
        },
      },
    ],
  };
  const handlePrevArrowClick = useCallback(() => {
    sliderRef.current.slickPrev();
  }, [activeSlide, sliderRef]);

  const handleNextArrowClick = useCallback(() => {
    sliderRef.current.slickNext();
  }, [activeSlide, docList.length, sliderRef]);
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (sliderRef.current) {
        if (event.key === "ArrowRight") {
          sliderRef.current.slickNext();
        } else if (event.key === "ArrowLeft") {
          sliderRef.current.slickPrev();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [sliderRef]);
  const handleCarouselSwipeStart = () => {
    setIsCarouselBeingSwiped(true);
  };
  const handleCarouselSwipeEnd = () => {
    setIsCarouselBeingSwiped(false);
  };

  // Add event listeners and debugging messages
  useEffect(() => {
    const sliderElement = sliderRef.current;
    if (sliderElement) {
      sliderElement.addEventListener("swipeStart", () => {
        handleCarouselSwipeStart();
      });
      sliderElement.addEventListener("swipeEnd", () => {
        handleCarouselSwipeEnd();
      });
    }

    return () => {
      if (sliderElement) {
        sliderElement.removeEventListener(
          "swipeStart",
          handleCarouselSwipeStart
        );
        sliderElement.removeEventListener("swipeEnd", handleCarouselSwipeEnd);
      }
    };
  }, [sliderRef]);
  return (
    <ModalMainSectionWrapper>
      {" "}
      <ExpertsContainer locationProp={locationProp} disorderPage={disorderPage}>
        <ExpertsHeaderWrapper>
          <TitleContainer newHomePage={newHomePage}>
            <Title
              headerColor="#272727"
              title={newHomePage ? "Our Multidisciplinary Team of Mental Health Experts" : "Meet Our Multidisciplinary Team"}
              subTitle={subTitle}
              h1Tag={!newHomePage && !gurgaonHeading}
              disorderPage={disorderPage}
            />
            {gurgaonHeading && <SubTitle as="h3">Grounded in Compassion, Focused on Recovery</SubTitle>}
            {h3Subtitle && (
              <SubTitle
                disorderPage={disorderPage}
                dangerouslySetInnerHTML={{ __html: h3Subtitle }}
              />
            )}
          </TitleContainer>
          {showAlcoholJourneyNote && (
            <p>
              Led by experienced addiction specialists, we offer personalised
              alcohol addiction recovery services at our Sukoon Recovery
              Centre.
            </p>
          )}
          <BtnWrapper>
            <a
              href="http://patient.sukoonhealth.com/"
              target="_blank"
              rel="canonical"
              onClick={handleExpertsBookAppointmentClick}
              id="appoinmentBookModal"
              className="appoinmentBookModal"
            >
              <PrimaryLargeButton
                name="Book Appointment"
                // onClick={handleClick}
                id="appoinmentBookModal"
                className="appoinmentBookModal"
                type="submit"
              />
            </a>
          </BtnWrapper>
        </ExpertsHeaderWrapper>
        <ExpertsWebTabWrapper>
          <TabWrapper disorderPage={disorderPage}>
            {tabData.length > 0 &&
              tabData
                .sort((a, b) => a.strapi_id - b.strapi_id)
                .map((item) => (
                  <TabContentsContainer
                    key={item.id}
                    active={tabSelected === item.Slug}
                    onClick={handleTabChangeFunction(item.Slug)}
                  >
                    <p>{item.Team}</p>
                  </TabContentsContainer>
                ))}
          </TabWrapper>
        </ExpertsWebTabWrapper>
        <ExpertsRespTabWrapper>
          <TabWrapper>
            {tabData.length > 0 &&
              tabData
                .sort((a, b) => a.strapi_id - b.strapi_id)
                .filter((item) => item.Slug === tabSelected)
                .concat(tabData.filter((item) => item.Slug !== tabSelected))
                .map((item) => (
                  <TabContentsContainer
                    key={item.id}
                    data-slug={item.Slug}
                    active={tabSelected === item.Slug}
                    onClick={handleTabChangeFunction(item.Slug)}
                  >
                    <p>{item.Team}</p>
                  </TabContentsContainer>
                ))}
          </TabWrapper>
        </ExpertsRespTabWrapper>
        {docList.length > 0 &&
          (hasMounted ? (
            <Slider ref={sliderRef} {...settings}>
              {docList
                .sort((a, b) => {
                  if (a.rank === null) return 1;
                  if (b.rank === null) return -1;
                  return a.rank - b.rank;
                })
                .map((item) => (
                  <React.Fragment key={item.id}>
                    <Doctor
                      dataObj={item}
                      tabSelected={tabSelected}
                      isCarouselBeingSwiped={isCarouselBeingSwiped}
                    />
                  </React.Fragment>
                ))}
            </Slider>
          ) : (
            <Doctor
              dataObj={docList[0]}
              tabSelected={tabSelected}
              isCarouselBeingSwiped={false}
            />
          ))}
        <>
          {hasMounted && docList.length > 4 && (
            <ExpertSliderArrow>
              <ExpertsCustomArrow>
                <ExpertsLeftArrow
                  onClick={handlePrevArrowClick}
                  // active={sliderRef.current && activeSlide > 0}
                >
                  <svg
                    width="30"
                    height="16"
                    viewBox="0 0 11 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10 1L2 8.34426L10 15"
                      stroke="#000"
                      // {
                      //   sliderRef.current && activeSlide > 0 ? "#000" : "#00000054"
                      // }
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  {/* <WebArrow src={SlickLeftArrow} alt="left-arrow" />
              <ResponsiveArrow src={MidResponsiveLeftArrow} alt="left-arrow" /> */}
                </ExpertsLeftArrow>
                <ExpertsRightArrow
                  onClick={handleNextArrowClick}
                  // active={
                  //   activeSlide < docList.length &&
                  //   activeSlide !== docList.length - 1
                  // }
                >
                  <svg
                    width="30"
                    height="16"
                    viewBox="0 0 11 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L9 8.34426L1 15"
                      stroke="#000"
                      // {
                      //   activeSlide < docList.length &&
                      //   activeSlide !== docList.length - 1
                      //     ? "#00000054"
                      //     : "black"
                      // }
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  {/* <WebArrow src={SlickRightArrow} alt="right-arrow" />
              <ResponsiveArrow
                src={MidResponsiveRightArrow}
                alt="right-arrow"
              /> */}
                </ExpertsRightArrow>
              </ExpertsCustomArrow>
            </ExpertSliderArrow>
          )}
        </>

        {docList.length > 0 && (
          <ViewAllContainer>
            <Link to="/our-doctors/">
              <span>
                View All &nbsp;
                <CloudinaryImage
                  alt="viewall"
                  src="../../newDesignImages/homepage/back_black.svg"
                />
              </span>
            </Link>
          </ViewAllContainer>
        )}
        <ResponsiveDoctorFooter>
          <PrimaryLargeButton
            name="Book Appointment"
            onClick={handleExpertsFooterBookAppointmentClick}
            id="appoinmentBookModal"
            className="appoinmentBookModal"
            type="submit"
          />
          <Link to="/our-doctors/">
            <div>
              <p>View all</p>
            </div>
          </Link>
        </ResponsiveDoctorFooter>
      </ExpertsContainer>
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

export default Experts;
