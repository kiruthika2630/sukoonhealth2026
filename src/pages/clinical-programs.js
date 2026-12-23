// eslint-disable-next-line no-unused-vars
import React from "react";
import RecoveryJourneyComponent from "../components/recoverJourney";
import OtherLayout from "../layouts/otherLayout";
import { Seo } from "../components/SEO";

const RecoveryJourney = () => {
  return (
    <OtherLayout>
      <RecoveryJourneyComponent activeInd={0}/>
    </OtherLayout>
  );
};

export default RecoveryJourney;

export const Head = () => 
<Seo title="Sukoon || Recovery Journey Page" description="" siteUrl="" />

