// eslint-disable-next-line no-unused-vars
import React from "react";
import WeeklyRoutineComponent from "../components/weeklyRoutine";

import OtherLayout from "../layouts/otherLayout";
import { Seo } from "../components/SEO";

const WeeklyRoutine = () => {
  return (
    <OtherLayout>
      <WeeklyRoutineComponent />
    </OtherLayout>
  );
};

export default WeeklyRoutine;

export const Head = () => (
  <Seo title="Sukoon || Weekly Routine Page" description="" siteUrl="" />
);
