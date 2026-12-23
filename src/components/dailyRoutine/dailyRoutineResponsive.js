import React, { useState } from "react";
import Title from "../../newDesignComponents/title";
import {
  DailyRoutineTitleFlexWrapper,
  ButtonWrapper,
  DailyContentMainWrapper,
  DailyIndexResponsive,
  DailyResponsiveContentWrapper,
  DailyShowMoreButton,
  ContentTitle,
  TreatmentPhase,
  ContentDescription,
} from "./dailyRoutineStyle";
import DownArrow from "../../images/services/showMore_downArrow.svg";
import UpArrow from "../../images/facilities/upArrow.svg";
import TitleImage from "../../images/ourTestimonial/testmonial-title.svg";

export default function DailyRoutineResponsive({
  data,
  treatmentPage,
  disorderPage,
  customTitle,
  customSubtitle,
}) {
  const [showMore, setShowMore] = useState(false);

  const handleClick = () => {
    setShowMore(!showMore);
  };
  const uniqueData = [...new Set(data.map((item) => JSON.stringify(item)))].map(
    (string) => JSON.parse(string)
  );
  const slicedData = showMore ? uniqueData : uniqueData.slice(0, 3);
  return (
    <React.Fragment>
      <>
        {treatmentPage ? (
          <>
            <DailyRoutineTitleFlexWrapper>
              <Title
                headerColor="#272727"
                title={customTitle}
                mobResponsiveFont="24px"
                subTitle={customSubtitle}
                disorderPage={disorderPage}
              />
              <img src={TitleImage} alt="title" loading="lazy" />
            </DailyRoutineTitleFlexWrapper>
          </>
        ) : (
          <Title
            headerColor="#272727"
            title={customTitle || "Daily Routine"} subTitle={customSubtitle}
            mobResponsiveFont="24px"
          />
        )}
      </>
      <>
        {slicedData.map((item, index) => (
          <DailyContentMainWrapper key={index}>
            <DailyIndexResponsive lastIndex={index === slicedData.length - 1}>
              {(index + 1).toString().padStart(2, "0")}
            </DailyIndexResponsive>
            <DailyResponsiveContentWrapper>
              <ContentTitle treatmentPage={treatmentPage}>
                {item.title}
              </ContentTitle>
              {treatmentPage && (
                <TreatmentPhase>{item.subtitle}</TreatmentPhase>
              )}
              <ContentDescription treatmentPage={treatmentPage}>
                {item.description}
              </ContentDescription>
            </DailyResponsiveContentWrapper>
          </DailyContentMainWrapper>
        ))}
      </>
      <ButtonWrapper>
        <DailyShowMoreButton style={{ display: "flex" }} onClick={handleClick}>
          {showMore ? "Show less" : "Show more"}
          <span>
            <img
              src={showMore ? DownArrow : DownArrow}
              alt="down-arrow"
              preload="true"
              className={showMore ? "downArrow" : "upArrow"}
            />
          </span>
        </DailyShowMoreButton>
      </ButtonWrapper>
    </React.Fragment>
  );
}
