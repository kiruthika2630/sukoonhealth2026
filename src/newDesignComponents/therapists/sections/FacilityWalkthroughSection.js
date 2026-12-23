import React from "react";

export default function FacilityWalkthroughSection() {
  return (
    <section className="therapists-section therapists-facility-section" aria-labelledby="therapist-facility-heading">
      <div className="therapists-container">
        <h2 id="therapist-facility-heading" className="therapists-center">
          Take a walk through our facility
        </h2>
        <div className="therapists-video">
          <iframe
            src="https://www.youtube.com/embed/wuPzvQzU3Qs?start=6&amp;rel=0&amp;modestbranding=1"
            title="Take a walk through Sukoon's facility"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
           />
        </div>
      </div>
    </section>
  );
}
