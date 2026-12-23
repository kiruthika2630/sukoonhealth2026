// eslint-disable-next-line no-unused-vars
import React from "react";
import { CalendarSectionWrapper, DaysWrapper, Text } from "./calendarViewStyle";
import TimeEvent from "./timeEvent";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
export default function index() {
  return (
    <CalendarSectionWrapper className="hide-scrollbar">
      <div>
        <DaysWrapper>
          <div></div>
          {days.map((day) => (
            <div key={day}>
              <Text>{day}</Text>
            </div>
          ))}
        </DaysWrapper>
        <TimeEvent />
      </div>
    </CalendarSectionWrapper>
  );
}
