// eslint-disable-next-line no-unused-vars
import React from "react";
import { graphql } from "gatsby";
import DisorderLocationPageComponent from "../../components/disorderLocation";

import OtherLayout from "../../layouts/otherLayout";
import { Seo } from "../../components/SEO";

const DisorderLocations = () => {
  return (
    <OtherLayout>
      <DisorderLocationPageComponent />
    </OtherLayout>
  );
};

export default DisorderLocations;

export const Head = (props) => {
  // Fallback SEO or fetch specific SEO if available
  const title = "Disorder Locations | Sukoon Health";
  const description = "Find Sukoon Health centers and services near you.";
  const url = "https://www.sukoonhealth.com/disorder-locations/";

  return (
    <>
      <Seo
        title={title}
        description={description}
        siteUrl={url}
        // image={...} 
        // keywords={...}
        seoTitle={title}
      />{" "}
    </>
  );
};
