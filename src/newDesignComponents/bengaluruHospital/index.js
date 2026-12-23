import React from "react";
import AwardsSection from "../chattarpurLocation/sections/AwardsSection";
import "../chattarpurLocation/chattarpurLocation.css";
import { Link } from "gatsby";
import { Experts, Faq, Perspectives } from "../../components/homeV22/Collections";
import { Button, Icon, booking } from "../../components/homeV22/ui";
import RecoveryStages from "../../components/homeV22/RecoveryStages";
import { Contact } from "../../components/homeV22/Contact";
import ContentSlider from "../therapists/ContentSlider";
import YouTubeVideo from "../therapists/YouTubeVideo";
import HeroSection from "../therapists/sections/HeroSection";
import privateRoom from "../../images/facilities/bengaluru-facility/duluxe.webp";
import lounge from "../../images/facilities/bengaluru-facility/residentiallounges.webp";
import garden from "../../images/facilities/bengaluru-facility/terracegarden.webp";
import artRoom from "../../images/facilities/bengaluru-facility/arttheraphyactive.webp";
import emergencyRoom from "../../images/facilities/bengaluru-facility/emergencyactive.webp";
import waitingArea from "../../images/facilities/bengaluru-facility/waitingareaactive.png";
import recoveryGuide from "../../newDesignImages/pdf/a2r.pdf";
import { benefits, bengaluruDoctors, bengaluruStories, conditions, faqs, recoveryStages, signs } from "./content";
import "../../styles/therapistsPage.css";
import "./styles.css";

const gallery = [
  [privateRoom, "Private room"],
  [lounge, "Residential lounge"],
  [garden, "Terrace garden"],
  [artRoom, "Art therapy room"],
];
const careFeatures = [
  ["24/7 Emergency Care", emergencyRoom],
  ["Single Rooms for Privacy & Comfort", privateRoom],
  ["Gender-Specific Floors", lounge],
  ["Therapeutic and Recreational Spaces", artRoom],
  ["All Major Insurance Accepted", waitingArea],
];

function HospitalSection({ id, title, intro, className = "", children }) {
  return (
    <section id={id} className={`therapists-section ${className}`} aria-labelledby={`${id}-heading`}>
      <div className="therapists-container">
        <h2 id={`${id}-heading`}>{title}</h2>
        {intro && <p className="subtitle therapists-intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

const stages = recoveryStages.map(({ title, summary, steps }, index) => ({
  name: title.replace(" Phase", ""),
  short: ["Crisis support", "Coping strategies", "Long-term stability"][index],
  description: summary,
  items: steps,
}));
const stories = bengaluruStories.map(({ title, content }) => [content.replace(/^“|”$/g, ""), title]);
const questions = faqs.map(([title, answer], index) => ({
  id: "bengaluru-" + index, attributes: { title, answer },
}));

export default function BengaluruHospital({ members, groups }) {
  const team = members.length ? members : bengaluruDoctors;
  const specialties = members.length ? groups : Array.from(new Set(team.map(m => m.multidisciplinary_team)));
  return (
    <main className="therapist-page bengaluru-hospital">
      <HeroSection
        titleId="bengaluru-title"
        location="In-person psychiatric care at Sukoon Psychiatry Centre, Bengaluru"
        title="Find the Right Psychiatrist in Bangalore for Your Recovery Journey"
        intro="Turn mental health ups and downs into a journey of hope with a trusted psychiatrist in Bangalore."
      />

      <Experts
        id="bengaluru-team"
        title="Meet our Multi-disciplinary Team"
        description="Led by experienced psychiatrists in Bangalore, we offer personalised recovery services at our Sukoon Psychiatric Centre."
        groups={specialties}
        members={team}
        showAll
        consult={() => document.getElementById("contact")?.scrollIntoView()}
      />

      <HospitalSection
        id="bengaluru-conditions"
        title="What Do Our Psychiatrists Treat?"
        intro="Our psychiatrists support a wide range of mental health concerns with care that is personalised to you."
      >
        <ul className="bengaluru-conditions-grid">
          {conditions.map(([name, slug]) => (
            <li key={slug}>
              <Link className="therapists-card bengaluru-condition-card" to={`/disorders/${slug}/bangalore/`}>
                {name} <Icon name="arrow-right" />
              </Link>
            </li>
          ))}
        </ul>
      </HospitalSection>

      <HospitalSection
        id="virtual-tour"
        className="warm"
        title="Hear From Our Lead Psychiatrist"
      >
        <div className="bengaluru-facility-video">
          <YouTubeVideo videoId="SUSKBOM9DyM" title="Sukoon Psychiatry Centre in Bengaluru" />
        </div>
      </HospitalSection>

      <div className="therapists-pullquote bengaluru-care-quote">
        <div className="therapists-container">
          <p>Being kind to yourself creates space for change.</p>
        </div>
      </div>
      <HospitalSection id="bengaluru-gallery" title="Care at Sukoon Looks Like">
        <ContentSlider id="bengaluru-gallery-cards" label="facility photo" desktopCount={3}>
          {gallery.map(([source, caption]) => (
            <figure className="therapists-card bengaluru-gallery-card" key={caption}>
              <img src={source} alt="" loading="lazy" width="640" height="420" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </ContentSlider>
      </HospitalSection>

      <section className="therapists-recovery warm" id="bengaluru-recovery">
        <div className="wrap therapy-stages">
          <h2>How We Support Your Mental Health Treatment in Bangalore</h2>
          <h3>Introducing A2R+ (Acute to Recovery Plus) Model of Recovery</h3>
          <p className="subtitle therapists-intro">
            At Sukoon, we've created a unique 3-phase model for residential psychiatric care. This structured,
            evidence-based approach ensures comprehensive treatment, a sustainable recovery and smooth reintegration
            of our residents back into the community.
          </p>

          <RecoveryStages stages={stages} label="A2R+ recovery stages" />
          <div className="stage-foot">
            <a href={recoveryGuide} target="_blank" rel="noopener noreferrer">
              Read More About A2R+ <Icon name="arrow-right" />
            </a>
            <span>Acute to Recovery Plus · Three-stage model</span>
          </div>
        </div>
      </section>

      <HospitalSection
        id="bengaluru-patient-care"
        title="Redefining Patient-Centred Care in India"
        intro="At Sukoon, we see mental health not as a disability, but as a challenge that can be understood, supported, and overcome with compassionate, patient-centred care. We are here to support you at every step of your recovery journey."
      >
        <ContentSlider id="bengaluru-feature-cards" label="care feature" desktopCount={3}>
          {careFeatures.map(([title, image]) => (
            <article className="therapists-card bengaluru-care-feature" key={title}>
              <img src={image} alt="" loading="lazy" width="640" height="400" />
              <div className="therapists-card-body bengaluru-care-feature-copy">
                <h3>{title}</h3>
              </div>
            </article>
          ))}

        </ContentSlider>
        <div className="therapists-book-banner">
          <h3>Get personalised mental health treatment from our experts</h3>
          <Button href={booking} arrow>Book an Appointment</Button>
        </div>
      </HospitalSection>

      <HospitalSection
        id="bengaluru-benefits"
        title="Benefits of Consulting a Psychiatrist"
        intro="Reaching out to a psychiatrist can be an important step towards understanding your emotions and receiving care that supports recovery."
        className="warm"
      >
        <ContentSlider id="bengaluru-benefit-cards" label="consultation benefit" desktopCount={3}>
          {benefits.map(([title, description, image]) => (
            <article className="therapists-card bengaluru-benefit-card" key={title}>
              <img src={image} alt="" loading="lazy" width="640" height="400" />
              <div className="therapists-card-body">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </ContentSlider>
      </HospitalSection>

      <HospitalSection
        id="bengaluru-when-to-seek-care"
        title="How Do I Know If I Need a Psychiatrist?"
        intro="Sometimes the signs are subtle. Here are a few to look out for."
      >
        <ul className="bengaluru-sign-list">
          {signs.map(sign => (
            <li key={sign}><Icon name="check-circle" />{sign}</li>
          ))}
        </ul>
      </HospitalSection>

      <div className="delhi-page">
        <AwardsSection />
      </div>

      <Perspectives id="bengaluru-stories" title="Stories of Hope"
        eyebrow="Hear from those finding strength with our Mental Health Treatment"
        items={stories} />
      <Faq id="bengaluru-faq" items={questions} />
      <Contact intro="Request a callback to speak with our Bengaluru team about your care options." />
    </main>
  );
}
