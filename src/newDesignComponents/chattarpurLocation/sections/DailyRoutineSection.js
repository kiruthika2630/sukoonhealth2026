import React from "react";
import { routine } from "../content";
import { SectionHeading } from "../shared";
import CardSlider from "../CardSlider";

export default function DailyRoutineSection() {
  return (
    <section
      id="daily-routine"
      className="delhi-section"
      aria-labelledby="delhi-routine-title"
    >
      <div className="wrap">
        <SectionHeading
          eyebrow="Life at Sukoon"
          id="delhi-routine-title"
          title="Finding a Way Forward Through Structure"
          subtitle="Life at our rehabilitation centre is thoughtfully structured to build the habits that support long-term recovery — from morning movement to evening reflection."
        />
        <CardSlider
          id="delhi-routine-slides"
          label="daily routine"
          desktopCount={3}
        >
          {routine.map((item, index) => (
            <article className="delhi-routine-card" key={item.title}>
              <div className="delhi-card-image">
                <img src={item.image} alt={item.title} loading="lazy" />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="delhi-card-body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </CardSlider>
      </div>
    </section>
  );
}
