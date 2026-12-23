// eslint-disable-next-line no-unused-vars
import React from "react";
import OtherLayout from "../../layouts/otherLayout";
import Jobsheader from "./jobsHeader";
import { SingleSectionPadding } from "../mediaDetail/mediaDetailStyle";
import Faq from "../faq";
function JobsDetailComponent({ data }) {
  const { strapiJob } = data;
  return (
    <OtherLayout>
      <Jobsheader toPath="/career" dataObj={strapiJob || {}} />
      <SingleSectionPadding>
        <Faq />
      </SingleSectionPadding>
    </OtherLayout>
  );
}

export default JobsDetailComponent;
