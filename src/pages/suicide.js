// eslint-disable-next-line no-unused-vars
import React from "react";

import OtherLayout from "../layouts/otherLayout";
import SuicideComponent from "../components/suicideComponent";
import { Seo } from "../components/SEO";

function Suicide() {
  return (
    <OtherLayout>
      <SuicideComponent />
    </OtherLayout>
  );
}

export default Suicide;

export const Head = () => (
  <Seo title="Sukoon || Suicide Help" description="" siteUrl="" />
);
