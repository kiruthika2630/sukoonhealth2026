import React, { useEffect, useRef, useState } from "react";
import { Link } from "gatsby";
import styled from "styled-components";
import HtmlContent from "../../components/HtmlContent";

const CardWrapper = styled.div`
  position: relative;
  min-width: 250px;
  min-height: 400px;
  border-radius: 8px;
  overflow: hidden;
  background: #c2ded5;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;

  @media (max-width: 768px) {
    min-height: 350px;
    min-width: 100%;
  }
`;

/** Single bottom stack so title + description never overlap */
const BottomContent = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1;
  padding: 1rem 1.25rem 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.55) 28%,
    rgba(0, 0, 0, 0.78) 100%
  );
`;

const Title = styled.p`
  margin: 0;
  color: #fff;
  font-family: "Lato-Regular";
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
  width: 100%;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 22px;
  }
`;

const Description = styled.div`
  margin: 0;
  color: #fff;
  font-family: "Lato-Regular";
  font-size: 14px;
  font-weight: 400;
  line-height: 1.45;
  opacity: 0.95;
  overflow-y: auto;
  text-align: center;

  p {
    margin: 0 0 0.35em;
  }

  a {
    color: #fff;
    text-decoration: underline;
  }
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: inherit;
  flex: 1;
  min-width: 250px;

  @media (max-width: 768px) {
    min-width: 100%;
  }
`;

function StaticCard({ dataObj }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageSrc, setImageSrc] = useState(dataObj.imagePath);
  const ref = useRef();

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setImageSrc(dataObj.responsiveImagePath || dataObj.imagePath);
    }
  }, [dataObj.imagePath, dataObj.responsiveImagePath]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLoaded(true);
        }
      },
      { rootMargin: "100px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const hasDescription = !!(dataObj.description && dataObj.description.trim());

  const card = (
    <CardWrapper
      ref={ref}
      style={{
        backgroundImage: isLoaded && imageSrc ? `url(${imageSrc})` : "none",
      }}
    >
      <BottomContent>
        <Title>{dataObj.name}</Title>
        {hasDescription && (
          <Description>
            <HtmlContent content={dataObj.description} />
          </Description>
        )}
      </BottomContent>
    </CardWrapper>
  );

  if (dataObj.path) {
    return <StyledLink to={dataObj.path}>{card}</StyledLink>;
  }

  return card;
}

export default StaticCard;
