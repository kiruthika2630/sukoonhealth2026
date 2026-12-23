import React, { useRef, useState } from "react";
import { Button, Icon, phone } from "../homeV22/ui";
import DetailsAndForm from "./detailsAndForm";
import reception from "../../images/getInTouch/headerImage.jpg";
import "../disordersLanding/landing.scss";
import "./contact.scss";

const centres = [
  { city: "Gurugram", address: "Plot No. 4P, Sector 56, Gurugram 122011" },
  {
    city: "Bengaluru",
    address:
      "New BEL Road, 22, 2nd Main Road, Poornapura, Bengaluru, Karnataka 569954",
  },
  {
    city: "Chhatarpur, New Delhi",
    address: "32-B, DLF Chhatarpur Farms, New Delhi 110068",
    rehab: true,
  },
  {
    city: "Hyderabad",
    address:
      "Lane No. 6, Road No. 12, NBT Nagar, Banjara Hills, Hyderabad, Telangana 500034",
  },
].map((centre) => {
  const name = centre.rehab
    ? "Sukoon Recovery Centre"
    : "Sukoon Psychiatry Centre";
  return {
    ...centre,
    name,
    destination: encodeURIComponent(name + ", " + centre.address),
  };
});

function VisitUs() {
  const [active, select] = useState(centres[0]);
  const map = useRef(null);
  return (
    <section className="warm visit-us">
      <div className="wrap">
        <div className="eyebrow">Visit us</div>
        <h2>Our centres</h2>
        <p className="subtitle">
          Four centres across India. Visits are by appointment.
        </p>
        <div className="address-grid">
          {centres.map((centre) => (
            <article key={centre.city} className="card">
              <span>
                {centre.rehab
                  ? "Rehabilitation centre"
                  : "Inpatient psychiatry hospital"}
              </span>
              <h3>
                <Icon name="pin" />
                {centre.city}
              </h3>
              <address>
                <b>{centre.name}</b>
                {centre.address}
              </address>
              <div className="map-actions">
                <button
                  type="button"
                  aria-label={"View map for " + centre.city}
                  aria-pressed={active === centre}
                  aria-controls="centre-map"
                  onClick={() => {
                    select(centre);
                    map.current.scrollIntoView({ block: "nearest" });
                  }}
                >
                  View map
                </button>
                <a
                  href={
                    "https://www.google.com/maps/dir/?api=1&destination=" +
                    centre.destination
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  Get Directions <Icon name="arrow-right" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <iframe
          ref={map}
          id="centre-map"
          title={"Map of " + active.name + ", " + active.city}
          loading="lazy"
          allowFullScreen
          src={
            "https://www.google.com/maps?q=" +
            active.destination +
            "&output=embed"
          }
        />
      </div>
    </section>
  );
}

export default function GetInTouch() {
  return (
    <div className="sk-home contact-landing">
      <main>
        <section className="expert-banner dark">
          <picture>
            <img src={reception} alt="" fetchpriority="high" />
          </picture>
          <div className="wrap">
            <h1>Get in Touch</h1>
            <p className="subtitle">
              Have questions about treatment or appointments? Speak with our
              care team or send us a message.
            </p>
            <div className="actions">
              <Button variant="light" href={phone}>
                <Icon name="phone" /> Call Us
              </Button>
              <Button variant="outline-light" href="#contact" arrow>
                Send a Message
              </Button>
            </div>
          </div>
        </section>
        <DetailsAndForm centres={centres} />
        <VisitUs />
      </main>
    </div>
  );
}
