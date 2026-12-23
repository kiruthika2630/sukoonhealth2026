// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  DailyRoutineMobWrapper,
  DailyRoutineSection,
  DailyRoutineWebWrapper,
} from "./dailyRoutineStyle";
import DailyRoutineWeb from "./dailyRoutineWeb";
import DailyRoutineResponsive from "./dailyRoutineResponsive";
import UpLine from "../../images/facilities/dailyRoutine/daily_routine_upper_line.svg";
import DownLine from "../../images/facilities/dailyRoutine/daily_routine_down_line.svg";

// Default daily routine data
const defaultDailyRoutineArray = [
  {
    title: "Yoga",
    lineImage: UpLine,
    description:
      "Our fitness therapists have designed effective classes that will help you recover both physically & mentally",
  },
  {
    title: "Psychiatric Consult",
    lineImage: DownLine,
    description:
      "Meet with your dedicated Psychiatrist! We will ensure that you recieve personalized medical care and attention.",
  },
  {
    title: "Mental Gym",
    lineImage: UpLine,
    description:
      "Depending on your needs,our therapists will conduct various cognitive exercises to stimulate your brain.",
  },
  {
    title: "Nutritionist",
    lineImage: DownLine,
    cusWidth: "42%",
    description:
      "Our clinical nutritionist will plan your meals tailor-made to your health requirements.It is important to us that you eat right!",
  },
  {
    title: "Psychotherapy Session",
    lineImage: UpLine,
    cusWidth: "35%",
    description:
      "Build emotional strength & resilience in therapy with your clinical psychologist in a private & comfortable environment",
  },
  {
    title: "Art Therapy Session",
    lineImage: DownLine,
    description:
      "Freely express yourself using drawing, painting, crafts, clay, music, storytelling, creative writing, or movement",
  },
  {
    title: "Recreational Activities",
    lineImage: UpLine,
    description:
      "Unwind with some recreational activities such as board games, movie screenings to relieve stress. It also helps with sleep regulation",
  },
  {
    title: "Progress Monitoring",
    lineImage: DownLine,
    description:
      "Consult with your doctor again to review your progress, We believe in round the clock care",
  },
  {
    title: "Physiotherapy",
    lineImage: UpLine,
    description:
      "Our physical therapist will conduct a one on one session to address your body aches & pains.It is essential for your sustained recovery",
  },
  {
    title: "Night Check-Up",
    lineImage: DownLine,
    description:
      "Before you hit the bed, Our doctor on duty will check on you to ensure that you are geared for a good night's sleep",
  },
];

export default function DailyRoutineComponent({
  routineData,
  activeStep = 2,
  treatmentPage,
  disorderPage,
  customTitle,
  customSubtitle,
}) {
  // Use provided data or fall back to default data
  const DailyRoutineArray = routineData || defaultDailyRoutineArray;
  return (
    <DailyRoutineSection disorderPage={disorderPage}>
      <DailyRoutineWebWrapper disorderPage={disorderPage}>
        <DailyRoutineWeb
          data={DailyRoutineArray}
          activeStep={activeStep}
          treatmentPage={treatmentPage}
          disorderPage={disorderPage}
          customTitle={customTitle}
          customSubtitle={customSubtitle}
        />
      </DailyRoutineWebWrapper>
      <DailyRoutineMobWrapper disorderPage={disorderPage}>
        <DailyRoutineResponsive
          data={DailyRoutineArray}
          treatmentPage={treatmentPage}
          disorderPage={disorderPage}
          customTitle={customTitle}
          customSubtitle={customSubtitle}
        />
      </DailyRoutineMobWrapper>
    </DailyRoutineSection>
  );
}
