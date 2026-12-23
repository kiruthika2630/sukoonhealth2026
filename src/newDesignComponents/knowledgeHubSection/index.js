import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "gatsby";
import styled from "styled-components";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Title from "../title";
import { MaxWidthContainer } from "../bookAppoinment/style";
import { SingleSectionWrapper } from "../../styles/homePageStyle";
import {
  ResponsiveArrow,
  TestMonialRightArrow,
  TestmonialArrowDots,
  TestmonialCustomArrow,
  TestmonialDotItem,
  TestmonialDotWrapper,
  TestmonialSingleArrow,
  TestmonialSliderArrow,
  WebArrow,
} from "../ourTestimonials/ourTestimonialStyle";
import LeftArrow from "../../images/ourTestimonial/left-arrow.svg";
import RightArrow from "../../images/ourTestimonial/right-arrow.svg";
import MidResponsiveLeftArrow from "../../images/ourTestimonial/testimonial_resp_left_arrow_1199.svg";
import MidResponsiveRightArrow from "../../images/ourTestimonial/testimonial_resp_right_arrow_1199.svg";

const MAX_ITEMS = 9;
const DESKTOP_SLIDES = 3;
const MOBILE_BREAKPOINT = 769;

const SectionInner = styled(MaxWidthContainer)`
  padding: 0 5rem;

  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 0 50px;
  }

  @media (max-width: 992px) and (min-width: 768px) {
    padding: 0 50px;
  }

  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

const CarouselWrapper = styled.div`
  .slick-list {
    margin: 0 -12px;
  }

  .slick-track {
    display: flex !important;
    align-items: stretch;
  }

  .slick-slide {
    height: auto;
    padding: 0 12px;
    box-sizing: border-box;

    > div {
      height: 100%;
    }
  }
`;

const Card = styled.article`
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
  border: 1px solid #e4ece9;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: transform 0.18s ease, box-shadow 0.18s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
  }
`;

const Thumb = styled.div`
  width: 100%;
  aspect-ratio: 16 / 10;
  background: #f0f4f2;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const CardBody = styled.div`
  padding: 1.25rem 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const CardTitle = styled.h3`
  margin: 0 0 0.5rem;
  font-family: "Lato-Regular", sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: #13443e;
  line-height: 1.35;

  a {
    color: inherit;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const Excerpt = styled.p`
  margin: 0 0 1rem;
  font-size: 0.95rem;
  line-height: 1.5;
  color: #4a5a57;
  flex: 1;
`;

const ReadLink = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: #13443e;

  a {
    color: inherit;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const getYoutubeThumb = (url) => {
  if (!url || typeof url !== "string") return null;
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/
  );
  return m ? `https://img.youtube.com/vi/${m[1]}/hqdefault.jpg` : null;
};

const stripHtml = (value) => {
  if (!value || typeof value !== "string") return "";
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
};

const getSlidesPerPage = () =>
  typeof window !== "undefined" && window.innerWidth < MOBILE_BREAKPOINT
    ? 1
    : DESKTOP_SLIDES;

function KnowledgeHubCard({ post }) {
  const thumb =
    post.imageUrl || getYoutubeThumb(post.youtubeUrl) || null;
  const excerpt = stripHtml(post.description || "");
  const short =
    excerpt.length > 160 ? `${excerpt.slice(0, 157)}…` : excerpt;

  return (
    <Card>
      <Thumb>
        {thumb ? <img src={thumb} alt="" loading="lazy" /> : null}
      </Thumb>
      <CardBody>
        <CardTitle>
          <Link to={`/blog/${post.slug}/`}>{post.title}</Link>
        </CardTitle>
        {short ? <Excerpt>{short}</Excerpt> : <Excerpt>&nbsp;</Excerpt>}
        <ReadLink>
          <Link to={`/blog/${post.slug}/`}>
            {post.youtubeUrl ? "Watch" : "Read more"} →
          </Link>
        </ReadLink>
      </CardBody>
    </Card>
  );
}

/**
 * @param {{ title?: string, blogs: Array<{ title: string, description?: string, slug: string, imageUrl?: string | null, youtubeUrl?: string | null }> }} props
 */
export default function KnowledgeHubSection({ title = "Knowledge Hub", blogs = [] }) {
  const items = (blogs || []).filter((b) => b?.slug).slice(0, MAX_ITEMS);
  const [activeSlide, setActiveSlide] = useState(0);
  const [slidesPerPage, setSlidesPerPage] = useState(DESKTOP_SLIDES);
  const sliderRef = useRef(null);

  useEffect(() => {
    const updateSlidesPerPage = () => setSlidesPerPage(getSlidesPerPage());
    updateSlidesPerPage();
    window.addEventListener("resize", updateSlidesPerPage);
    return () => window.removeEventListener("resize", updateSlidesPerPage);
  }, []);

  const settings = {
    dots: false,
    arrows: false,
    infinite: false,
    speed: 500,
    slidesToShow: DESKTOP_SLIDES,
    slidesToScroll: DESKTOP_SLIDES,
    centerMode: false,
    responsive: [
      {
        breakpoint: MOBILE_BREAKPOINT,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
    beforeChange: (_current, next) => {
      setActiveSlide(next);
    },
  };

  const dotCount = Math.ceil(items.length / slidesPerPage);
  const showCarouselNavigation = items.length > slidesPerPage;
  const lastSlideIndex = Math.max(0, items.length - slidesPerPage);

  const handlePrevArrowClick = useCallback(() => {
    sliderRef.current?.slickPrev();
  }, []);

  const handleNextArrowClick = useCallback(() => {
    sliderRef.current?.slickNext();
  }, []);

  const handleDotClick = useCallback(
    (index) => {
      sliderRef.current?.slickGoTo(index * slidesPerPage);
    },
    [slidesPerPage]
  );

  if (!items.length) return null;

  return (
    <SingleSectionWrapper
      responsiveMargin="1.5rem 0 0.5rem 0"
      margin="2.875rem 0 0"
    >
      <SectionInner>
        <Title title={title || "Knowledge Hub"} disorderPage />
        <CarouselWrapper>
          <Slider ref={sliderRef} {...settings}>
            {items.map((post) => (
              <div key={post.slug}>
                <KnowledgeHubCard post={post} />
              </div>
            ))}
          </Slider>
        </CarouselWrapper>
        {showCarouselNavigation ? (
          <TestmonialSliderArrow>
            <TestmonialCustomArrow>
              <TestmonialSingleArrow
                onClick={handlePrevArrowClick}
                active={activeSlide > 0}
              >
                <WebArrow src={LeftArrow} alt="Previous" />
                <ResponsiveArrow src={MidResponsiveLeftArrow} alt="Previous" />
              </TestmonialSingleArrow>
              <TestmonialArrowDots>
                {Array.from({ length: dotCount }, (_, index) => (
                  <TestmonialDotWrapper
                    key={`knowledge-hub-dot-${index}`}
                    onClick={() => handleDotClick(index)}
                  >
                    <TestmonialDotItem
                      active={
                        slidesPerPage === 1
                          ? activeSlide === index
                          : activeSlide === index * slidesPerPage
                      }
                    />
                  </TestmonialDotWrapper>
                ))}
              </TestmonialArrowDots>
              <TestMonialRightArrow
                onClick={handleNextArrowClick}
                active={activeSlide < lastSlideIndex}
              >
                <WebArrow src={RightArrow} alt="Next" />
                <ResponsiveArrow src={MidResponsiveRightArrow} alt="Next" />
              </TestMonialRightArrow>
            </TestmonialCustomArrow>
          </TestmonialSliderArrow>
        ) : null}
      </SectionInner>
    </SingleSectionWrapper>
  );
}
