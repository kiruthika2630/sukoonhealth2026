import React from "react";
import styled from "styled-components";
import MapComponent from "../../components/maps";
import Title from "../title";
import TitleImage from "../../images/ourTestimonial/testmonial-title.svg";
import { OurTestiMonialTitleWrapper } from "../ourTestimonials/ourTestimonialStyle";

/** Same flex + graphics as testimonials, with tighter padding above the map. */
const MapTitleRow = styled(OurTestiMonialTitleWrapper)`
  && {
    padding: 3rem 5rem 1.5rem;
  }
  @media (max-width: 1600px) {
    && {
      padding: 2rem 5rem 1.25rem;
    }
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    && {
      padding: 0 50px 1rem;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    && {
      padding: 0 50px 1rem;
    }
  }
  @media (max-width: 768px) {
    && {
      padding: 0.5rem 1rem 1rem;
    }
  }
`;

/** Breaks out of centered content to viewport width (map only). */
const MapFullBleed = styled.div`
  width: 100vw;
  max-width: none;
  margin-left: calc(50% - 50vw);
  margin-right: calc(50% - 50vw);
  position: relative;
  line-height: 0;
  background: #e8ece9;

  & > div {
    width: 100%;
  }

  iframe {
    display: block;
    width: 100% !important;
    min-height: 420px;
    height: min(52vh, 520px) !important;
    border: 0;
  }

  @media (max-width: 768px) {
    iframe {
      min-height: 320px;
      height: 40vh !important;
    }
  }
`;

const MapSectionRoot = styled.section`
  margin: 1.5rem 0 0;
  overflow: visible;

  @media (max-width: 768px) {
    margin: 1rem 0 0;
  }
`;

/**
 * Embedded map for disorder–location pages: same heading treatment as Clinical Experts
 * testimonials; map is full-bleed below the title row.
 */
export default function DisorderLocationMapSection({ mapEmbedSrc, title, subTitle }) {
  if (!mapEmbedSrc) return null;

  return (
    <MapSectionRoot aria-label="Location map">
      <MapTitleRow>
        <Title
          title={title || "Find us"}
          subTitle={
            subTitle ||
            "Visit our facility for in-person consultations and care."
          }
          disorderPage
        />
        <img src={TitleImage} alt="" loading="lazy" aria-hidden />
      </MapTitleRow>
      <MapFullBleed>
        <MapComponent locationLink={mapEmbedSrc} />
      </MapFullBleed>
    </MapSectionRoot>
  );
}
