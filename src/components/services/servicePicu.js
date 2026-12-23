import React, { useState } from "react";
import Title from "../../newDesignComponents/title";
import {
  PICUResponsiveWrapper,
  PICUShowMore,
  ServicePICUContentWrapper,
  ServicePICUImageWrapper,
} from "./serviceStyle";
import { ServicePicuArray } from "../facilitiesCommon/arrayCommonData";
import DownArrow from "../../images/services/showMore_downArrow.svg";
import UpArrow from "../../images/facilities/upArrow.svg";

export default function ServicePicu() {
  const [showAll, setShowAll] = useState(false);

  const visiblePicus = showAll
    ? ServicePicuArray
    : ServicePicuArray.slice(0, 4);

  const handleSeeToggle = () => {
    setShowAll(!showAll);
  };

  return (
    <React.Fragment>
      <div>
        <Title
          headerColor="#272727"
          title="Your Safety is our Responsibility"
          subTitle="Our PICUs for mental health are designed to minimise the risk of self-harm and injury. Our first-of-its-kind unit has"
        />
      </div>
      <ServicePICUContentWrapper>
        {ServicePicuArray.map((picu, index) => (
          <ServicePICUImageWrapper key={index}>
            <img
              src={picu.imagePath}
              alt={picu.title || "PICU feature"}
              width={80}
              height={80}
              loading="lazy"
              decoding="async"
            />
            <p>{picu.title}</p>
          </ServicePICUImageWrapper>
        ))}
      </ServicePICUContentWrapper>
      <PICUResponsiveWrapper>
        {visiblePicus.map((picu, index) => (
          <ServicePICUImageWrapper key={index}>
            <img
              src={picu.imagePath}
              alt={picu.title || "PICU feature"}
              width={80}
              height={80}
              loading="lazy"
              decoding="async"
            />
            <p>{picu.title}</p>
          </ServicePICUImageWrapper>
        ))}
      </PICUResponsiveWrapper>
      <PICUShowMore>
        <button style={{ display: "flex" }} onClick={handleSeeToggle}>
          {showAll ? "Show less" : "Show more"}
          <span>
            <img src={showAll ? UpArrow : DownArrow} alt="arrow" />
          </span>
        </button>
      </PICUShowMore>
    </React.Fragment>
  );
}
