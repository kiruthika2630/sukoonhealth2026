import React from "react";
import { Button, Icon } from "../homeV22/ui";
import banner from "../../images/blog-banner.png";

export default function BlogContent() {
  return (
    <section className="expert-banner dark">
      <picture>
        <img src={banner} alt="" fetchpriority="high" />
      </picture>
      <div className="wrap">
        <span className="eyebrow">Discover</span>
        <h1>Blog</h1>
        <p className="subtitle">
          Backed by research, verified by our clinical experts
        </p>
        <p className="blog-intro">
          Our articles explain mental health conditions, treatment and recovery
          in India, so you can talk about them with the people you care about.
        </p>
        <div className="actions">
          <Button href="#main-blog-section" variant="light" arrow>
            Explore Articles
          </Button>
          <Button href="#pagination-section" variant="outline-light">
            <Icon name="play" />
            Expert Videos
          </Button>
        </div>
      </div>
    </section>
  );
}
