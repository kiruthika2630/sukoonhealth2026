import React from "react";
import banner from "../../images/blog-banner.png";
import { Button } from "../homeV22/ui";

export default function MediaHeader() {
  return (
    <section className="expert-banner dark">
      <picture>
        <img src={banner} alt="" fetchpriority="high" />
      </picture>
      <div className="wrap">
        <span className="eyebrow">News and Media</span>
        <h1>Sukoon in the Spotlight</h1>
        <p className="subtitle">
          Explore Sukoon’s journey, innovations and perspectives on mental
          health care in India.
        </p>
        <div className="actions">
          <Button variant="light" href="#coverage" arrow>
            Explore Coverage
          </Button>
        </div>
      </div>
    </section>
  );
}