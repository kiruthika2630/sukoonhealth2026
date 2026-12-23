import React, { useState } from "react";
import { useAllExperts } from "../homeV22/AllExperts";
import { DoctorResults, Faq } from "../homeV22/Collections";
import { Button, booking } from "../homeV22/ui";
import { expertsFaqArray } from "../../newDesignComponents/arrayNewData/faqArrayData";
import { CONDITIONS_HERO_IMAGES } from "../../data/conditionsMasterPageContent";
import "../disordersLanding/landing.scss";
import "./directory.scss";

const centres = {
  "sukoon-psychiatry-centre-bengaluru": "Bengaluru",
  "sukoon-recovery-centre-chhatarpur": "Chhatarpur, New Delhi",
  "sukoon-psychiatry-centre-gurgaon": "Gurugram",
  "psychiatrist-hyderabad": "Hyderabad",
};

// The live directory has tied and unranked profiles. Keep their editorial
// sequence within each specialty while allowing CMS rank changes to take priority.
const tieOrder = [
  // Psychiatrists
  401, 362, 420, 361, 372, 373, 452, 363, 458, 364, 374, 392, 442, 440, 451,
  // Psychologists
  388, 371, 378, 346, 370, 377, 439, 450, 386, 380, 412, 367, 443, 444, 445, 449,
  // Psychiatric social workers
  297, 366, 448,
];

function orderProfiles(members, groups) {
  const specialties = groups.map((group) => group.Slug);
  const position = (list, key) => {
    const index = list.indexOf(key);
    return index === -1 ? list.length : index;
  };
  return [...members].sort((a, b) =>
    position(specialties, a.multidisciplinary_team?.Slug) -
      position(specialties, b.multidisciplinary_team?.Slug) ||
    (a.rank ?? Infinity) - (b.rank ?? Infinity) ||
    position(tieOrder, a.strapi_id) - position(tieOrder, b.strapi_id) ||
    a.strapi_id - b.strapi_id
  );
}

function FilterTabs({ label, all, options, value, onChange }) {
  return (
    <div role="group" aria-label={label}>
      <span className="eyebrow">{label}</span>
      <div className="tabs">
        {[["", all], ...options].map(([slug, name]) => (
          <button
            type="button"
            key={slug}
            aria-pressed={value === slug}
            onClick={() => onChange(slug)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

function Directory() {
  const { members, groups } = useAllExperts();
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [centre, setCentre] = useState("");
  const term = search.trim().toLowerCase();
  const doctors = orderProfiles(members, groups).filter((member) => {
    if (specialty && member.multidisciplinary_team?.Slug !== specialty) return false;
    if (centre && !member.locations?.some(({ Slug }) => Slug === centre)) return false;
    return [member.title, member.designation, member.specialisation, member.qualification]
      .join(" ").toLowerCase().includes(term);
  });

  function reset() {
    setSearch("");
    setSpecialty("");
    setCentre("");
  }

  return (
    <section id="directory" className="experts">
      <div className="wrap">
        <div className="expert-intro">
          <h2>Find a mental health expert</h2>
          <p className="subtitle">
            A multi-disciplinary approach to treatment recognizes and values the
            input of medical and allied health professionals in the provision of
            care. Hence, our team of over 30+ mental health professionals
            comprises psychiatrists, clinical psychologists, occupational
            therapists, social workers, art-based therapists, physiotherapists,
            and visiting consultants in{" "}
            <a href="https://sukoonhealth.com/psychiatric-hospital-in-Gurgaon/">Gurgaon</a>{" "}
            and{" "}
            <a href="https://sukoonhealth.com/psychiatric-hospital-in-bengaluru/">Bengaluru.</a>
          </p>
        </div>
        <div className="doctor-filters">
          <FilterTabs
            label="Specialty"
            all="All specialties"
            options={groups.map(({ Slug, Team }) => [Slug, Team])}
            value={specialty}
            onChange={setSpecialty}
          />
          <FilterTabs
            label="City"
            all="All cities"
            options={Object.entries(centres)}
            value={centre}
            onChange={setCentre}
          />
          <label>
            Search
            <input type="search" placeholder="Name or area of expertise" value={search}
              onChange={(event) => setSearch(event.target.value)} />
          </label>
        </div>
        <div className="doctor-count">
          <p role="status">{doctors.length ? `${doctors.length} ${doctors.length === 1 ? "expert" : "experts"}` : "No matches. Try another name or clear the filters."}</p>
          {(search || specialty || centre) && <Button variant="ghost" onClick={reset}>Clear filters</Button>}
        </div>
        <DoctorResults doctors={doctors} centres={centres} />
      </div>
    </section>
  );
}

export default function DoctorsComponent() {
  return (
    <div className="sk-home doctors-landing">
      <main>
        <section className="expert-banner dark">
          <picture>
            <source media="(max-width: 767px)" srcSet={CONDITIONS_HERO_IMAGES.mobile} />
            <img src={CONDITIONS_HERO_IMAGES.desktop} alt="" fetchpriority="high" />
          </picture>
          <div className="wrap">
            <h1>Meet our doctors and mental health experts</h1>
            <p className="subtitle">Our psychiatrists, psychologists, therapists and social workers work together to plan your care.</p>
            <div className="actions">
              <Button href="#directory" variant="light" arrow>Find an Expert</Button>
              <Button href={booking} variant="outline-light">Book Appointment</Button>
            </div>
          </div>
        </section>
        <Directory />
        <Faq items={expertsFaqArray} />
      </main>
    </div>
  );
}
