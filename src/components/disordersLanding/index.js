import React from "react";
import Centres from "../homeV22/Centres";
import { Faq } from "../homeV22/Collections";
import { Button, Icon, Rail, booking } from "../homeV22/ui";
import { CONDITIONS_HERO_IMAGES } from "../../data/conditionsMasterPageContent";
import content from "./content.json";
import "./landing.scss";

const { hero, intro, cards, knowledge, faqs } = content;

function Intro({ copy }) {
  return (
    <div className="expert-intro">
      <h2>{copy.title}</h2>
      <p className="subtitle">{copy.description}</p>
    </div>
  );
}

export default function DisordersLanding({ videos }) {
  const talks = videos.filter(({ title, Slug }) => title && Slug);
  return (
    <div className="sk-home disorder-landing">
      <main>
        <section className="expert-banner dark">
          <picture>
            <source media="(max-width: 767px)" srcSet={CONDITIONS_HERO_IMAGES.mobile} />
            <img src={CONDITIONS_HERO_IMAGES.desktop} alt="" />
          </picture>
          <div className="wrap">
            <h1>{hero.title}</h1>
            <p className="subtitle">{hero.description}</p>
            <div className="actions">
              <Button href={booking} variant="light" arrow>Book Appointment</Button>
            </div>
          </div>
        </section>
        <section id="expert-specialities">
          <div className="wrap">
            <Intro copy={intro} />
            <div className="row">
              {cards.map(({ title, description, href }) => (
                <div className="split third" key={title}>
                  <article className="card specialty">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <Button href={href} aria-label={"Read more about " + title}>
                      Read more
                    </Button>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
        {talks.length > 0 && (
          <section className="warm" aria-label="Expert videos">
            <div className="wrap">
              <Intro copy={knowledge} />
              <Rail kind="locations talks" label="expert videos">
                {talks.map(({ Slug, title, image }) => (
                  <a className="card talk" key={Slug} href={"/video/" + Slug.toLowerCase() + "/"}>
                    <span className="talk-cover">
                      {image?.url && <img loading="lazy" src={image.url} alt="" />}
                      <span className="disk"><Icon name="play" /></span>
                    </span>
                    <h3>{title}</h3>
                  </a>
                ))}
              </Rail>
            </div>
          </section>
        )}
        <Centres />
        <Faq items={faqs} />
      </main>
    </div>
  );
}
