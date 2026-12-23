import React from "react";
import { Icon, Rail } from "./ui";
import delhi from "../../newDesignImages/homepage/chhatarpur-facility.webp";
import gurgaon from "../../newDesignImages/homepage/gurgaon-facility.webp";
import bangalore from "../../newDesignImages/homepage/bangalore-facility.webp";
import hyderabad from "../../images/homePage/hyd-facility.webp";
import sonipat from "../../newDesignImages/homepage/jgu.webp";

const centres = [
  ["Chattarpur", delhi, "/rehabilitation-centre-in-delhi/", "Rehab Centre"],
  ["Gurgaon", gurgaon, "/psychiatric-hospital-in-gurgaon/"],
  ["Bangalore", bangalore, "/psychiatric-hospital-in-bengaluru/"],
  ["Hyderabad", hyderabad, "/psychiatric-hospital-in-hyderabad/"],
  [
    "Sonipat",
    sonipat,
    "https://maps.app.goo.gl/AHAfszKhhzbMkJsR8",
    "Student Mental Health Centre, O.P. Jindal Global University",
  ],
];
export default function Centres({
  locations = [],
  title = "Find Your Nearest Sukoon Centre",
  intro,
  limit,
}) {
  const cards = locations.length
    ? locations.map(({ name, imagePath, path, description }) => [
        name, imagePath, path, typeof description === "string" ? description : "",
      ])
    : centres.slice(0, limit);
  return (
    <section className="centre-section" aria-label="Sukoon centres">
      <div className="wrap">
        {intro ? (
          <div className="heading">
            <h2>{title}</h2>
            <p className="subtitle">{intro}</p>
          </div>
        ) : (
          <h2 className="heading">{title}</h2>
        )}
        <Rail kind="locations" label="centres">
          {cards.map(([name, img, url, description]) => (
            <a key={url} className="card location" href={url}>
              {img && <img
                src={img}
                loading="lazy"
                alt={"Sukoon " + name + " centre"}
              />}
              <h3>
                <Icon name="pin" />
                {name}
              </h3>
              {(description || !locations.length) && (
                <p>{description || "Inpatient Psychiatry Hospital"}</p>
              )}
              <strong>
                Visit The Centre <Icon name="arrow-right" />
              </strong>
            </a>
          ))}
        </Rail>
      </div>
    </section>
  );
}

