// eslint-disable-next-line no-unused-vars
import React from "react";
import OtherLayout from "../../layouts/otherLayout";
import { Seo } from "../../components/SEO";
import ChhatarpurHealthDetail from "../../components/chhatarpurHealthStudio/chhatarpurHealthDetail";
const id = ({ location }) => {
  const data = location?.state?.data;
  return (
    <OtherLayout>
      <ChhatarpurHealthDetail data={data} />
    </OtherLayout>
  );
};

export default id;

export const Head = () => (
  <Seo title="Sukoon || Health Detail Page" description="" siteUrl="" />
);
