// eslint-disable-next-line no-unused-vars
import React from "react";
import Faq from "../../components/faq";

export default function FaqNew({ bg, faqArrayProp, locationProp, disorderPage }) {
  return (
    <Faq
      bg={bg}
      newHomepage
      internationalPatients
      faqArrayProp={faqArrayProp}
      locationProp={locationProp}
      disorderPage={disorderPage}
    />
  );
}
