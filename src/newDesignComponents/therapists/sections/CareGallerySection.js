import React from "react";
import ContentSlider from "../ContentSlider";
import why1 from "../../../images/therapists/why-1.jpg";
import why2 from "../../../images/therapists/why-2.jpg";
import why3 from "../../../images/therapists/why-3.jpg";
import why4 from "../../../images/therapists/why-4.jpg";

export default function CareGallerySection() {
  return (
    <section className="therapists-section" aria-labelledby="care-at-sukoon-heading">
      <div className="therapists-container">
        <h2 id="care-at-sukoon-heading">
          Care At Sukoon Looks Like
        </h2>
        <div className="therapists-care-gallery">
          <ContentSlider id="therapist-care-gallery" label="care image" desktopCount={4} mobileOnly>
          <img src={why1} alt="A clinician in a consultation room" loading="lazy" width="800" height="600" />
          <img
            src={why2}
            alt="Mental health professionals working together"
            loading="lazy"
            width="800"
            height="600"
           />
          <img src={why3} alt="A welcoming care environment" loading="lazy" width="800" height="600" />
          <img src={why4} alt="Compassionate mental health support" loading="lazy" width="800" height="600" />
          </ContentSlider>
        </div>
      </div>
    </section>
  );
}
