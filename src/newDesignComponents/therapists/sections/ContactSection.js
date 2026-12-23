import React from "react";

export default function ContactSection() {
  return (
    <section className="therapists-section therapists-contact">
      <div className="therapists-container">
        <h2>We Are Here For You</h2>
        <p className="subtitle therapists-intro">
          100% confidential conversations.<br />
          In your own time, at your own pace.<br />
          With the discretion you deserve.
        </p>
        <div className="therapists-contact-actions">
          <a className="therapists-button therapists-action" href="https://patient.sukoonhealth.com/">
            Book An Appointment <span aria-hidden="true">→</span>
          </a>
          <a className="therapists-button therapists-button-outline therapists-action" href="tel:+918448156500">Call Us</a>
        </div>
      </div>
    </section>
  );
}
