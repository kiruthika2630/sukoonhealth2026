// eslint-disable-next-line no-unused-vars
import React from "react";
import CareerPageComponent from "../../components/career";
import OtherLayout from "../../layouts/otherLayout";
import { Seo } from "../../components/SEO";

const CareerPage = () => {
  return (
    <OtherLayout>
      <CareerPageComponent />
    </OtherLayout>
  );
};

export default CareerPage;

export const Head = () => (
  <Seo title="Sukoon || Career" description="" siteUrl="" />
);
