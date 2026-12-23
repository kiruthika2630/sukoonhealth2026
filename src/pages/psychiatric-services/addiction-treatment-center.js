// eslint-disable-next-line no-unused-vars
import React from "react";
import OtherLayout from "../../layouts/otherLayout";
import ServicesPageComponent from "../../components/services";
import { Seo } from "../../components/SEO";
import { outpatientPsychometric } from "../../newDesignComponents/arrayNewData/faqArrayData";

function index() {
  return (
    <OtherLayout>
      <ServicesPageComponent
        activeTab={1}
        activeService="Habit_Deaddiction"
        faqArrayProp={outpatientPsychometric}
      />
    </OtherLayout>
  );
}

export default index;

export const Head = () => (
  <Seo title="Services || Art-Based Therapy" description="" siteUrl="" />
);
