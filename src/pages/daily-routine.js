// eslint-disable-next-line no-unused-vars
import React from "react";
import RecoveryJourneyComponent from "../components/recoverJourney";

import OtherLayout from "../layouts/otherLayout";
import { Seo } from "../components/SEO";

const DailyRoutine = () => {
  return (
    <OtherLayout>
      <RecoveryJourneyComponent activeInd={1}/>
    </OtherLayout>
  );
};

export default DailyRoutine;

export const Head = () => 
<Seo title="Sukoon || Recovery Journey Page" description="" siteUrl="" />

