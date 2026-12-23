import React from "react";
import { contact } from "../content";
import { Button, Icon, SectionHeading } from "../shared";
export default function LocationSection() {
  return (
    <section
      id="location"
      className="delhi-section"
      aria-labelledby="delhi-map-title"
    >
      <div className="wrap">
        <SectionHeading
          eyebrow="Location"
          id="delhi-map-title"
          title="Find Us in Chattarpur"
          subtitle="Sukoon Recovery Centre, Chattarpur, New Delhi"
          centered
        />
        <div className="delhi-map">
          <iframe
            title="Sukoon Recovery Centre — Chattarpur, New Delhi"
            src="https://www.google.com/maps?q=Sukoon+Recovery+Centre,+Chattarpur,+New+Delhi&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="delhi-map-actions">
          <Button
            href={contact.maps}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
          >
            <Icon name="pin" />
            Open in Google Maps
          </Button>
          <Button
            href="https://www.google.com/maps/dir/?api=1&destination=Sukoon+Recovery+Centre,+Chattarpur,+New+Delhi"
            target="_blank"
            rel="noreferrer"
          >
            Get Directions <Icon name="arrow" />
          </Button>
        </div>
      </div>
    </section>
  );
}
