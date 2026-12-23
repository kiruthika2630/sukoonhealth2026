import { Link } from "gatsby";
import React from "react";
import { SpanText, SubTitle } from "./aboutUSStyles";

const WhatWeDoSection = () => {
  return (
    <div>
      {" "}
      <SubTitle>What We Do</SubTitle>
      <SpanText>
        Sukoon Health is India's leading mental health hospital chain, offering{" "}
        <a href="/psychiatric-services/acute-psychiatry-care/" target="_blank">
          {" "}
          residential
        </a>{" "}
        and{" "}
        <a
          href="/mental-health-consultation/clinical-psychologists-in-india/"
          target="_blank"
        >
          {" "}
          outpatient
        </a>{" "}
        psychiatry,{" "}
        <a
          href="/mental-health-consultation/mental-health-counselling-services/"
          target="_blank"
        >          psychology,
        </a>{" "}
        and{" "}
        <a href="/rehabilitation-services/alcohol-deaddiction/" target="_blank">
          de-addiction
        </a>{" "}
        services. We follow a personalised recovery model with the individual at
        the
        <a href="/rehabilitation-centre-in-delhi/" target="_blank">
          {" "}
          centre
        </a>{" "}
        of our care ecosystem. Our multidisciplinary{" "}
        <a href="/our-doctors/" target="_blank">
          {" "}
          team
        </a>
        , composed of psychiatrists, clinical psychologists, counsellors,
        psychiatric social workers, art therapists, nurses, general physicians
        and pharmacists represents a comprehensive approach to mental health
        care. This multidisciplinary team ensures that every aspect of an
        individual's mental health is addressed with expertise and empathy.
      </SpanText>
    </div>
  );
};

export default WhatWeDoSection;
