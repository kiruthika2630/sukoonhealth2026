import React, { useEffect, useRef, useState } from "react";
import { Link } from "gatsby";
import HtmlContent from "../HtmlContent";
import {
  MediaWrapper,
  BackWrapper,
  MentalHealthHeader,
  SocialIcon,
  ContentWrapper,
  BlogBannerShadeSection,
  PillarPageContainer,
  TableOfContents,
  TableOfContentsUnorderedList,
  TableOfContentsList,
  ContentMainWrapper,
  ResponsiveTableOfContents,
  HeaderTextSpanWrapper,
  ResponsiveTableWrapper,
  IndividualPillarDataWrapper,
} from "./mediaDetailStyle";
import FB from "../../images/mediaDetail/facebook.svg";
import Instagram from "../../images/mediaDetail/instagram.svg";
import Article from "../../images/header/moreMenu.png";
import {
  FacilitiesHeaderCardContainer,
  VideoSectionWrapper,
} from "../facilitiesHeaderCard/facilitiesHeaderCardStyle";
import DownArrow from "../../newDesignImages/blog/expand_more.png";
import BookAppointmentModal from "../bookAppointmentModal";
import TouchForm from "../getInTouch/touchForm";
import AppoinmentForm from "../../newDesignComponents/bookAppoinment/appoinmentForm";
import FlowerBg from "../../newDesignImages/blog/key_flowerbg.svg";

function MediaDetailContent(props) {
  const { dataObj, toPath, title } = props;
  const [, setPath] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [manuallyScrolled, setManuallyScrolled] = useState(false);
  const headingsRef = useRef([]);
  const tocContainerRef = useRef(null);
  const tocItemsRef = useRef([]);
  const responsiveTocContainerRef = useRef(null);
  const responsiveTocItemsRef = useRef([]);
  const [showRestOfComponents, setShowRestOfComponents] = React.useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formSuccess, setformSuccess] = useState(false);
  const [displayMsg, setDisplayMsg] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const threshold = 300;
      if (window.scrollY > threshold) {
        setShowRestOfComponents(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const isBrowser = typeof window !== "undefined";
    if (isBrowser) {
      setPath(window.location.hash.replaceAll("#", "").replaceAll("%20", " "));
    }
  }, []);

  useEffect(() => {
    const isBrowser = typeof window !== "undefined";
    if (isBrowser) {
      window.addEventListener("scroll", clearMargin, { passive: true });
      return () => window.removeEventListener("scroll", clearMargin);
    }
  }, [activeId]);

  useEffect(() => {
    if (headingsRef.current.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (!manuallyScrolled) {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveId(entry.target.id);
              }
            });
          }
        },
        { rootMargin: "0px 0px -80% 0px" }
      );

      headingsRef.current.forEach((heading) => {
        if (heading) observer.observe(heading);
      });

      return () => {
        if (headingsRef.current.length) {
          headingsRef.current.forEach((heading) => {
            if (heading) observer.unobserve(heading);
          });
        }
      };
    }
  }, [manuallyScrolled]);

  const onSelectList = (pathname) => {
    setPath(pathname);
    setShowAll(false);
    const element = document.getElementById(pathname);
    if (element) {
      setManuallyScrolled(true);
      element.scrollIntoView({ behavior: "smooth" });
      setActiveId(pathname);

      setTimeout(() => {
        setManuallyScrolled(false);
      }, 500);
    }
  };

  const BackBtn = () => {
    return (
      <Link to={toPath}>
        <MediaWrapper>
          <div>
            <svg
              width="13"
              height="20"
              viewBox="0 0 13 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.333 20L0.333008 10L10.333 0L12.6663 2.33333L4.99967 10L12.6663 17.6667L10.333 20Z"
                fill="#1C1B1F"
              />
            </svg>
          </div>
          <BackWrapper>
            <p> Back</p>
          </BackWrapper>
        </MediaWrapper>
      </Link>
    );
  };

  const SocialMediaIcon = () => {
    return (
      <SocialIcon>
        <a
          href="https://www.instagram.com/sukoonhealth"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon instagram-icon"
        >
          <img src={Instagram} alt="instagram" />
        </a>
        <a
          href="https://www.facebook.com/sukoonhealth/"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon facebook-icon"
        >
          <img src={FB} alt="facebook" />
        </a>
      </SocialIcon>
    );
  };

  function calculateReadingTime(description, wordsPerMinute = 200) {
    if (!description) {
      return 0;
    }
    const wordCount = description.length;
    const readingTimeMinutes = Math.ceil(wordCount / wordsPerMinute);
    return readingTimeMinutes;
  }

  // function calculateDaysAgo(dateString) {
  //   const currentDate = new Date();
  //   const providedDate = new Date(dateString);
  //   const timeDifference = currentDate - providedDate;
  //   const daysDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
  //   if (daysDifference === 0) {
  //     return "Today";
  //   } else if (daysDifference === 1) {
  //     return "1 day ago";
  //   } else {
  //     return `${daysDifference} days ago`;
  //   }
  // }

  const onScrollTo = (id) => {
    const preElement = document.getElementById(activeId);
    if (preElement) {
      preElement.style.marginTop = "0px";
    }
    setActiveId(id);
    const element = document.getElementById(id);
    setTimeout(() => {
      element.style.marginTop = "110px";
    }, 800);
  };

  const clearMargin = () => {
    const preElement = document.getElementById(activeId);
    if (preElement) {
      preElement.style.marginTop = "0px";
    }
  };

  const { isPillar } = dataObj || {};

  useEffect(() => {
    const activeTocItem = tocItemsRef.current.find(
      (item) => item && item.dataset.id === activeId
    );
    if (activeTocItem && tocContainerRef.current) {
      const container = tocContainerRef.current;
      const offsetTop = activeTocItem.offsetTop;
      const scrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;
      const itemHeight = activeTocItem.clientHeight;

      // Check if the active item is out of view
      if (
        offsetTop < scrollTop ||
        offsetTop + itemHeight > scrollTop + containerHeight
      ) {
        // Calculate the target scroll position with a 10px offset
        const targetScrollTop = offsetTop - 10;

        // Smooth scroll to the target position
        smoothScroll(container, targetScrollTop);
      }
    }
  }, [activeId]);
  useEffect(() => {
    const activeResponsiveTocItem = responsiveTocItemsRef.current.find(
      (item) => item && item.dataset.id === activeId
    );
    if (activeResponsiveTocItem && responsiveTocContainerRef.current) {
      const container = responsiveTocContainerRef.current;
      const offsetTop = activeResponsiveTocItem.offsetTop;
      const scrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;
      const itemHeight = activeResponsiveTocItem.clientHeight;

      if (
        offsetTop < scrollTop ||
        offsetTop + itemHeight > scrollTop + containerHeight
      ) {
        const targetScrollTop = offsetTop - 30;
        smoothScroll(container, targetScrollTop);
      }
    }
  }, [activeId]);

  const smoothScroll = (element, target) => {
    const start = element.scrollTop;
    const change = target - start;
    const duration = 500; // duration in ms
    let currentTime = 0;

    const animateScroll = () => {
      currentTime += 20;
      const val = Math.easeInOutQuad(currentTime, start, change, duration);
      element.scrollTop = val;
      if (currentTime < duration) {
        requestAnimationFrame(animateScroll);
      }
    };
    animateScroll();
  };

  // Easing function for smooth scrolling
  Math.easeInOutQuad = function (t, b, c, d) {
    t /= d / 2;
    if (t < 1) return (c / 2) * t * t + b;
    t--;
    return (-c / 2) * (t * (t - 2) - 1) + b;
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setShowModal(true);
    }, 45000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);
  const handleCloseModal = () => {
    setShowModal(false);
    document.body.style.overflow = "unset";
  };

  // Function to extract video ID from YouTube URL
  const getYoutubeVideoId = (url) => {
    if (!url || typeof url !== "string") {
      return null;
    }
    const regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  // Use the same approach as location pages (VideoSukoon component)
  const sanitizedLink = React.useMemo(() => {
    if (!dataObj.youtube_url || typeof dataObj.youtube_url !== "string") return "";
    
    const link = dataObj.youtube_url.trim();
    
    // First try regex-based extraction (handles all YouTube URL formats)
    const regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/;
    let match = link.match(regex);
    let videoId = match ? match[1] : null;
    
    // If regex didn't work, try URL parsing
    if (!videoId) {
      try {
        // Handle URLs that might not have protocol
        const urlWithProtocol = link.startsWith('http') ? link : `https://${link}`;
        const url = new URL(urlWithProtocol);
        
        if (url.hostname.includes("youtu.be")) {
          videoId = url.pathname.replace("/", "").split("?")[0].split("&")[0];
        } else if (url.pathname.includes("/embed/")) {
          // Extract video ID from embed URL (strip all parameters)
          videoId = url.pathname.split("/embed/")[1].split("?")[0].split("&")[0];
        } else if (url.hostname.includes("youtube.com")) {
          videoId = url.searchParams.get("v") || "";
        }
      } catch (error) {
        console.error("Error parsing YouTube URL:", error);
        return "";
      }
    }
    
    // Validate video ID (YouTube video IDs are always 11 characters)
    if (!videoId || videoId.length !== 11 || !/^[\w-]{11}$/.test(videoId)) {
      console.error("Invalid YouTube video ID:", videoId);
      return "";
    }
    
    // Use standard youtube.com domain to avoid Error 153
    // Some videos may require the standard domain instead of nocookie
    return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&enablejsapi=1`;
  }, [dataObj.youtube_url]);
  
  const showSection = dataObj.youtube_url !== null && dataObj.youtube_url !== "" && sanitizedLink !== "";
  const embedUrl = sanitizedLink;
  
  // Debug logging for troubleshooting (only in development)
  React.useEffect(() => {
    if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
      if (showSection && !embedUrl) {
        console.warn('YouTube video URL present but embed URL generation failed:', {
          youtube_url: dataObj.youtube_url,
          showSection,
          type: typeof dataObj.youtube_url,
        });
      }
      if (embedUrl) {
        console.log('YouTube embed URL generated:', embedUrl);
      }
    }
  }, [showSection, embedUrl, dataObj.youtube_url]);
  const hasRootKeyTakeaways = dataObj.keytakeaways;

  const sortedPillars = [...(dataObj.pillar || [])].sort(
    (a, b) => (a.keytakeaways ? 1 : 0) - (b.keytakeaways ? 1 : 0)
  );
  const allSections = [
    ...(hasRootKeyTakeaways
      ? [
          {
            Slug: "root-key-takeaways",
            Title: "Key Takeaways",
            keytakeaways: true,
            Description: {
              data: {
                Description:
                  dataObj.keytakeaways_description?.data
                    ?.keytakeaways_description,
              },
            },
          },
        ]
      : []),
    ...sortedPillars,
  ];
  const removeEmptyText = (text) => {
    if (typeof text !== "string" || text.includes("&nbsp;")) {
      return "";
    }
    return text.replace(/\s+/g, " ").trim();
  };
  const allSectionsWithText = allSections.map((section) => {
    return {
      ...section,
      Description: {
        data: {
          Description: removeEmptyText(section.Description?.data?.Description),
        },
      },
    };
  });
  return (
    <React.Fragment>
      <BackBtn />
      {showSection && embedUrl ? (
        <VideoSectionWrapper show={showSection}>
          <iframe
            src={embedUrl}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
            frameBorder="0"
          ></iframe>
        </VideoSectionWrapper>
      ) : (
        <FacilitiesHeaderCardContainer
          height="600px"
          customStyle="blog"
          responsiveHeight="600px"
          bgImage={
            dataObj?.youtube_url
              ? `https://img.youtube.com/vi/${getYoutubeVideoId(
                  dataObj.youtube_url
                )}/hqdefault.jpg`
              : dataObj?.image && dataObj?.image?.data !== null
              ? dataObj?.image?.url
              : Article
          }
          responsiveImage={
            dataObj?.youtube_url
              ? `https://img.youtube.com/vi/${getYoutubeVideoId(
                  dataObj.youtube_url
                )}/hqdefault.jpg`
              : dataObj?.image && dataObj?.image?.data !== null
              ? dataObj?.mobile_image?.url
              : Article
          }
        >
          <BlogBannerShadeSection>
            <MentalHealthHeader>
              <h1>{dataObj ? dataObj.title : ""}</h1>
              {title !== "media" && (
                <p className="cheer-card-sub-title">
                  {/* {dataObj?.createdAt
                  ? `${calculateDaysAgo(dataObj?.createdAt)}`
                  : ""}{" "}
                .{" "} */}
                  {calculateReadingTime(
                    dataObj.isPillar
                      ? dataObj.pillar
                        ? dataObj?.pillar[0].Description.data.Description
                        : new Date()
                      : dataObj?.content.data.content
                  )}{" "}
                  Min Read
                </p>
              )}
            </MentalHealthHeader>
          </BlogBannerShadeSection>
        </FacilitiesHeaderCardContainer>
      )}

      {showRestOfComponents && (
        <>
          {isPillar && (
            <PillarPageContainer>
              <TableOfContents ref={tocContainerRef}>
                <h5>Table of contents</h5>
                <TableOfContentsUnorderedList>
                  {allSectionsWithText
                    ? allSectionsWithText.map((data, index) => (
                        <TableOfContentsList
                          active={activeId === data.Slug}
                          key={data.Slug}
                          data-id={data.Slug}
                          ref={(el) => (tocItemsRef.current[index] = el)}
                          onClick={() => onSelectList(data.Slug)}
                        >
                          <a href={`#${data.Slug}`}>
                            {data?.keytakeaways && data?.keytakeaways
                              ? "Key Takeaways"
                              : data.Title}
                          </a>
                        </TableOfContentsList>
                      ))
                    : ""}
                </TableOfContentsUnorderedList>
              </TableOfContents>

              <ResponsiveTableWrapper showAll={showAll}>
                <ResponsiveTableOfContents
                  ref={responsiveTocContainerRef}
                  showAll={showAll}
                >
                  <HeaderTextSpanWrapper onClick={() => setShowAll(!showAll)}>
                    Table of contents
                    <span>
                      <img src={DownArrow} alt="arrow" />
                    </span>
                  </HeaderTextSpanWrapper>
                  {showAll && (
                    <TableOfContentsUnorderedList>
                      {allSectionsWithText
                        ? allSectionsWithText.map((data, index) => (
                            <TableOfContentsList
                              active={activeId === data.Slug}
                              key={data.Slug}
                              data-id={data.Slug}
                              ref={(el) =>
                                (responsiveTocItemsRef.current[index] = el)
                              }
                              onClick={() => onSelectList(data.Slug)}
                            >
                              <a
                                onClick={() => onScrollTo(data.Slug)}
                                href={`#${data.Slug}`}
                              >
                                {data?.keytakeaways && data?.keytakeaways
                                  ? "Key Takeaways"
                                  : data.Title}
                              </a>
                            </TableOfContentsList>
                          ))
                        : ""}
                    </TableOfContentsUnorderedList>
                  )}
                </ResponsiveTableOfContents>
              </ResponsiveTableWrapper>
              <ContentMainWrapper onScroll={clearMargin}>
                {allSectionsWithText
                  ? allSectionsWithText.map((data, index) => (
                      <IndividualPillarDataWrapper
                        key={data.Title}
                        id={data.Slug}
                        ref={(el) => (headingsRef.current[index] = el)}
                        keytakeaways={data?.keytakeaways ?? false}
                      >
                        <h2 className="cheer-card-title pillar-page-title">
                          {data?.keytakeaways && data?.keytakeaways
                            ? "Key Takeaways"
                            : data.Title}{" "}
                          {data?.keytakeaways && (
                            <img src={FlowerBg} alt="flower-bg" />
                          )}
                        </h2>
                        <hr />
                        <p className="cheer-card-sub-title">
                          <HtmlContent
                            className="cheer-card-sub"
                            content={data.Description.data.Description}
                          />
                        </p>
                      </IndividualPillarDataWrapper>
                    ))
                  : ""}
              </ContentMainWrapper>
              <SocialMediaIcon />
              {showModal && (
                <>
                  <BookAppointmentModal
                    open={showModal}
                    onCloseModal={handleCloseModal}
                    title="Book Appointment"
                    subTitle="Reach out and take the first step towards recovery."
                    displayMsg={displayMsg}
                    setDisplayMsg={setDisplayMsg}
                  >
                    <AppoinmentForm
                      blogPage
                      displayMsg={displayMsg}
                      setDisplayMsg={setDisplayMsg}
                    />
                  </BookAppointmentModal>
                </>
              )}
            </PillarPageContainer>
          )}
          {!isPillar ? (
            <ContentWrapper>
              <p>
                <HtmlContent
                  content={dataObj && dataObj.content?.data?.content}
                />
              </p>
              <SocialMediaIcon />
            </ContentWrapper>
          ) : (
            ""
          )}
        </>
      )}
    </React.Fragment>
  );
}

export default MediaDetailContent;
