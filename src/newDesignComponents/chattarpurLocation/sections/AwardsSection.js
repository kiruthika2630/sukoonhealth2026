import React from "react";
import { SectionHeading } from "../shared";
import CardSlider from "../CardSlider";
import HealthcareAward from "../../../images/facilities/awards-health.png";
import NabhAward from "../../../images/facilities/Accrediation_1.png";
import MakeInIndiaAward from "../../../images/facilities/awards-make-india.png";

const awards = [
  {
    image: HealthcareAward,
    organisation: "ET Healthcare",
    description: "ET Healthcare award for best clinical services",
  },
  {
    image: NabhAward,
    organisation: "NABH",
    description: "NABH Accredited Facility award",
  },
  {
    image: MakeInIndiaAward,
    organisation: "Make In India",
    description: "Make in India Award for Best Psychiatric Hospital",
  },
];

export default function AwardsSection() {
  return (
    <section
      id="awards"
      className="delhi-section warm delhi-recognition"
      aria-labelledby="delhi-awards-title"
    >
      <div className="wrap">
        <SectionHeading
          id="delhi-awards-title"
          title="Awards & Accreditation"
        />
        <p className="delhi-awards-description">
          Sukoon Health Centres has been consistently ranked as the best mental
          healthcare hospital in the country by the{" "}
          <strong>Economic Times</strong> (2023, 2022). Our services are
          superior in every way as evidenced by our <strong>NABH</strong>{" "}
          accreditation and more.
        </p>
        <div className="delhi-awards">
          <CardSlider
            id="delhi-award-slides"
            label="awards"
            desktopCount={3}
            mobileOnly
          >
            {awards.map((award) => (
              <article key={award.organisation} className="delhi-award-card">
                <img
                  src={award.image}
                  alt={`${award.organisation} award`}
                  loading="lazy"
                />
                <div>
                  <p>{award.description}</p>
                  <strong>{award.organisation}</strong>
                </div>
              </article>
            ))}
          </CardSlider>
        </div>
      </div>
    </section>
  );
}
