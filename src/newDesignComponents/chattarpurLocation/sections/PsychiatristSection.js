import React from "react";
import { images } from "../content";
import { SectionHeading, VideoEmbed } from "../shared";

export default function PsychiatristSection() {
  return (
    <section
      className="delhi-section delhi-foreword"
      aria-labelledby="delhi-foreword-title"
    >
      <div className="wrap delhi-split">
        <div>
          <SectionHeading
            centered={false}
            eyebrow="Featured"
            id="delhi-foreword-title"
            title="Hear From Our Lead Psychiatrist"
            subtitle="Foreword by Dr. Jatin Tarwani"
          />
          <p>
            Grounded in compassion, focused on recovery. Discover the clinical
            philosophy behind personalised care at Sukoon.
          </p>
        </div>
        <VideoEmbed
          videoId="wuPzvQzU3Qs"
          title="Hear from Dr. Jatin Tarwani"
          image={images.jatin}
        />
      </div>
    </section>
  );
}
