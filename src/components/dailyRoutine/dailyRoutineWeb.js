import React, { useState } from "react";
import Title from "../../newDesignComponents/title";
import {
  ContentWrapper,
  ContentTitle,
  TreatmentPhase,
  ContentDescription,
  DailyRoutineLayoutWrapper,
  DailyRoutineWebTitle,
  Dot,
  DotWrapper,
  Line,
  ProgressBarContainer,
  Step,
} from "./dailyRoutineStyle";
import TitleImage from "../../images/ourTestimonial/testmonial-title.svg";
import UpLine from "../../images/facilities/dailyRoutine/daily_routine_upper_line.svg";
import DownLine from "../../images/facilities/dailyRoutine/daily_routine_down_line.svg";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";

export default function DailyRoutineWeb({
  data,
  treatmentPage,
  disorderPage,
  customTitle,
  customSubtitle,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const CARD_WIDTH_PERCENTAGE = 1;
  const STEPS_PER_SLIDE = disorderPage ? 4 : 5;
  const CONTENTS_PER_SLIDE = disorderPage ? 4 : 5;
  const handleDotClick = (index) => {
    setCurrentIndex(index * CONTENTS_PER_SLIDE);
  };

  const alternatingImages = [UpLine, DownLine];
  const translateXValue = -currentIndex * CARD_WIDTH_PERCENTAGE;

  // Calculate the number of slides
  const totalSlides = Math.ceil(data.length / CONTENTS_PER_SLIDE);

  return (
    <React.Fragment>
      <MaxWidthContainer>
        <DailyRoutineWebTitle disorderPage={disorderPage}>
          {treatmentPage ? (
            <>
              <Title
                headerColor="#272727"
                title={customTitle}
                subTitle={customSubtitle}
                disorderPage={disorderPage}
              />
              <img src={TitleImage} alt="title" loading="lazy" />
            </>
          ) : (
            <Title headerColor="#272727" title={customTitle || "Daily Routine"} subTitle={customSubtitle} />
          )}
        </DailyRoutineWebTitle>
      </MaxWidthContainer>
      <DailyRoutineLayoutWrapper disorderPage={disorderPage}>
        <MaxWidthContainer>
          <ProgressBarContainer
            disorderPage={disorderPage}
            style={{ transform: `translateX(${translateXValue}%)` }}
          >
            {Array.from({ length: STEPS_PER_SLIDE }).map((_, index) => {
              const dataIndex = currentIndex + index;
              return dataIndex < data.length ? (
                <React.Fragment key={index}>
                  {index > 0 && (
                    <Line isUpLine={index % 2 === 0} index={index} steps={10} />
                  )}
                  <Step
                    key={index}
                    image={alternatingImages[index % 2]}
                    isUpLine={index % 2 === 0}
                    index={index}
                    steps={STEPS_PER_SLIDE}
                    disorderPage={disorderPage}
                  />
                </React.Fragment>
              ) : null;
            })}

            {data
              .slice(currentIndex, currentIndex + CONTENTS_PER_SLIDE)
              .map((content, index) => (
                <ContentWrapper
                  key={index}
                  index={index}
                  steps={CONTENTS_PER_SLIDE}
                  isUpLine={index % 2 === 0}
                  cusWidth={content.cusWidth}
                  disorderPage={disorderPage}
                >
                  <ContentTitle
                    treatmentPage={treatmentPage}
                    disorderPage={disorderPage}
                  >
                    {content.title}
                  </ContentTitle>
                  {treatmentPage && (
                    <TreatmentPhase disorderPage={disorderPage}>
                      {content.subtitle}
                    </TreatmentPhase>
                  )}
                  <ContentDescription
                    treatmentPage={treatmentPage}
                    disorderPage={disorderPage}
                  >
                    {content.description}
                  </ContentDescription>
                </ContentWrapper>
              ))}
          </ProgressBarContainer>
          <DotWrapper>
            {Array.from({ length: totalSlides }).map((_, index) => (
              <Dot
                key={index}
                active={index === currentIndex / CONTENTS_PER_SLIDE}
                onClick={() => handleDotClick(index)}
              />
            ))}
          </DotWrapper>
        </MaxWidthContainer>
      </DailyRoutineLayoutWrapper>
    </React.Fragment>
  );
}
