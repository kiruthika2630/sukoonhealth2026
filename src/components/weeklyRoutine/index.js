// eslint-disable-next-line no-unused-vars
import React from "react";
import { HeaderText, DownloadSection } from "./weeklyRoutineStyle";
import { DefaultButton } from "../button";
import ExploreWeeklyRoutine from "./explore";
import YogaContent from "./yogaContent";
import CalendarSection from "../calendarView";
import FaqContent from "../faq";
export default function WeeklyRoutineComponent() {
  return (
    <div>
      <ExploreWeeklyRoutine />
      <CalendarSection />
      <HeaderText>Weekly Routine</HeaderText>
      <YogaContent />
      <DownloadSection>
        <div>
          <DefaultButton
            name="Download PDF"
            id="download_pdf"
            className="download_pdf"
          />
        </div>
      </DownloadSection>
      <FaqContent />
    </div>
  );
}
