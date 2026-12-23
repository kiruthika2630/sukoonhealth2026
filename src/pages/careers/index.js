import React from "react";
import { Seo } from "../../components/SEO";
import OtherLayout from "../../layouts/otherLayout";
import Careers from "../../newDesignComponents/careersPage";
import { CareersSiteFrame } from "../../newDesignComponents/careersPage/styles";
import { SITE_ORIGIN_WWW } from "../../utils/siteUrl";

export default function CareersPage() {
  return (
    <OtherLayout>
      <CareersSiteFrame as="main">
        <Careers />
      </CareersSiteFrame>
    </OtherLayout>
  );
}

export const Head = () => (
  <Seo
    seoTitle="Careers at Sukoon Health | Open Roles"
    description="Build the infrastructure for mental healthcare in India. Explore open roles at Sukoon Health."
    siteUrl={`${SITE_ORIGIN_WWW}/careers/`}
  />
);
