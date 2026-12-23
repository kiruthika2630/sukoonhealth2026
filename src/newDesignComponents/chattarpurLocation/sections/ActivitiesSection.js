import React from "react";
import { ChhatarpurActivitiesArray } from "../../../components/facilitiesCommon/arrayCommonData";
import { SectionHeading } from "../shared";
import CardSlider from "../CardSlider";

export default function ActivitiesSection() {
  return (
    <section
      id="activities"
      className="delhi-section"
      aria-labelledby="delhi-activities-title"
    >
      <div className="wrap">
        <SectionHeading
          eyebrow="Activities"
          id="delhi-activities-title"
          title="Going the Extra Mile for Every Resident"
          subtitle="We go beyond rehabilitation."
        />
        <p className="delhi-section-copy">
          From wellness and recreation to meaningful social engagement, every
          element of life at our rehabilitation centre is designed to support
          holistic recovery.
        </p>
        <CardSlider
          id="delhi-activity-slides"
          label="resident activities"
          desktopCount={3}
        >
          {ChhatarpurActivitiesArray.map((activity) => (
            <article className="delhi-activity-card" key={activity.title}>
              <picture>
                <source
                  media="(max-width: 768px)"
                  srcSet={activity.responsiveUrl}
                />
                <img
                  src={activity.imageUrl}
                  alt={activity.altText}
                  loading="lazy"
                />
              </picture>
              <div>
                <h3>{activity.title}</h3>
              </div>
            </article>
          ))}
        </CardSlider>
      </div>
    </section>
  );
}
