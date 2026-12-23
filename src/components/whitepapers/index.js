import React from "react";
import { Link } from "gatsby";
import { Button, Icon } from "../homeV22/ui";
import banner from "../../images/blog-banner.png";
import "../disordersLanding/landing.scss";
import "./whitepapers.scss";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function PaperCard({ paper }) {
  const { title, slug, authors, published_date, cover_image, pdf_file } = paper;
  const path = `/whitepapers/${slug.toLowerCase()}/`;
  return (
    <article className="card">
      {cover_image?.url && (
        <Link className="talk-cover" to={path} aria-label={title}>
          <img src={cover_image.url} loading="lazy" alt="" />
        </Link>
      )}
      <div className="paper-body">
        {published_date && (
          <time className="eyebrow" dateTime={published_date}>
            {dateFormat.format(new Date(published_date))}
          </time>
        )}
        <h3><Link to={path}>{title}</Link></h3>
        {authors && <p className="paper-authors">By {authors}</p>}
        <p>{paper.short_description}</p>
        <div className="actions">
          <Link className="sk-btn sk-btn--primary" to={path}>
            Read More <Icon name="arrow-right" />
          </Link>
          {pdf_file?.url && (
            <Button variant="secondary" href={pdf_file.url} target="_blank" rel="noopener noreferrer">
              View PDF <span aria-hidden="true">↗</span>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Whitepapers({ whitepapers = [] }) {
  const papers = whitepapers.filter((paper) => paper.slug);
  return (
    <div className="sk-home whitepapers-landing">
      <main>
        <section className="expert-banner dark">
          <picture><img src={banner} alt="" fetchpriority="high" /></picture>
          <div className="wrap">
            <span className="eyebrow">Research &amp; insights</span>
            <h1>Whitepapers</h1>
            <p className="subtitle">
              Explore research, evidence and perspectives from Sukoon Health on
              mental health, well-being and healthcare.
            </p>
            <div className="actions">
              <Button variant="light" href="#publications" arrow>Explore Whitepapers</Button>
            </div>
          </div>
        </section>
        <section id="publications" className="warm">
          <div className="wrap">
            <h2 className="heading">Latest Whitepapers</h2>
            {papers.length ? (
              <div className="row">
                {papers.map((paper) => (
                  <div className="split" key={paper.id}>
                    <PaperCard paper={paper} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="center">No whitepapers are available at the moment.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
