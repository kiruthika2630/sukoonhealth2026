// eslint-disable-next-line no-unused-vars
import React from "react";
import InsuranceComponent from "../components/insurance";
import OtherLayout from "../layouts/otherLayout";
import { Seo } from "../components/SEO";

const Insurance = () => {
  return (
    <OtherLayout>
      <InsuranceComponent />
    </OtherLayout>
  );
};

export default Insurance;

export const Head = () => (
  <Seo title="Sukoon || Insurance" description="" siteUrl="" />
);
