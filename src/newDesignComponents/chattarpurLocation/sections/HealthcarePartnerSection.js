import React from "react";
import CronusDesktop from "../../../newDesignImages/medanta/cronus_web.png";
import CronusMobile from "../../../newDesignImages/medanta/cronus_resp.png";

export default function HealthcarePartnerSection() {
  return (
    <section
      id="healthcare-partner"
      className="delhi-partner"
      aria-label="Our general healthcare partner"
    >
      <div className="wrap">
        <div className="delhi-partner-banner">
          <p>
            Sukoon Health is privileged to collaborate with Cronus Hospital as
            our general healthcare partner for our Recovery Centre residents.
          </p>
          <picture>
            <source media="(max-width: 768px)" srcSet={CronusMobile} />
            <img
              src={CronusDesktop}
              alt="Cronus Multi Speciality Hospital"
              loading="lazy"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}
