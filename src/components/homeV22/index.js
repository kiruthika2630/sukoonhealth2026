import React, { useRef } from "react";
import { Header, Footer } from "./Navigation";
import Centres from "./Centres";
import { Experts, Perspectives, Blogs, Faq } from "./Collections";
import { Consultation, Contact } from "./Contact";
import { useReveals, Icon, Button, Counter, phone } from "./ui";
import content from "./content.json";
import a2r from "../../newDesignImages/pdf/a2r.pdf";
import d2r from "../../newDesignImages/pdf/d2r.pdf";
import hero from "../../images/header/banner-bg.webp";
import "./grid.css";
import "./system.css";
import "./home.scss";

const { expertise, insurers } = content;

const trust = [
  ["users", "40K+ People Treated"],
  ["shield", "NABH Accredited"],
  ["star", "4.8 Rating"],
  ["award", "ET Healthcare Awardee"],
];
function Hero({ consult }) {
  return (
    <div className="home-banner">
      <section className="hero dark">
        <img
          className="scene"
          src={hero}
          alt="Two Sukoon clinicians reviewing care at a hospital workstation"
        />
        <div className="wrap">
          <div className="badges">
            <span className="badge">
              <Icon name="shield" />
              Trusted Mental Healthcare Hospitals
            </span>
            <a
              className="rating"
              href="https://www.google.com/search?q=Sukoon+Health+reviews"
            >
              <span className="google">G</span>
              <span>Trusted Mental Healthcare Hospitals</span>
              <strong>
                4.8 <span aria-hidden="true">★★★★★</span>
              </strong>
              <small>125+ reviews</small>
            </a>
          </div>
          <h1>Building the future of Mental Healthcare in India</h1>
          <p className="subtitle">
            Inpatient Psychiatric Hospitals &amp; Addiction Rehabilitation
            Centre
          </p>
          <p>
            Our Multidisciplinary Team of mental health experts bring 75+ years
            of combined experience to your recovery journey.
          </p>
          <div className="actions">
            <Button variant="light" onClick={consult} size="lg" arrow>
              Connect With Us
            </Button>
            <Button variant="outline-light" size="lg" href="#care">
              <Icon name="play" />
              Virtual Tour
            </Button>
          </div>
        </div>
      </section>
      <div className="dark">
        <ul className="trust wrap">
          {trust.map(([icon, title]) => (
            <li key={title}>
              <Icon name={icon} />
              {title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
const care = [
  [
    "brain",
    "Inpatient Psychiatric Hospitals",
    "Evidence-based residential psychiatric care for individuals with severe mental health disorders.",
    "Gurugram, Bengaluru & Hyderabad",
    "/psychiatric-hospital-in-gurgaon/",
  ],
  [
    "heart",
    "Addiction Rehabilitation Centre",
    "Structured residential recovery for addiction, with specialised detoxification and multidisciplinary support.",
    "Chhatarpur, New Delhi",
    "/rehabilitation-centre-in-delhi/",
  ],
];
function Care() {
  return (
    <section className="warm" id="care">
      <div className="wrap">
        <h2 className="heading">Find the Right Care</h2>
        <div className="row stagger">
          {care.map(([icon, title, description, cities, url], i) => (
            <div key={title} className="two">
              <a href={url + "#virtual-tour"} className="card care">
                <span className="disk">
                  <Icon name={icon} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <div>
                  <span>
                    <small>{i ? "Location" : "Locations"}</small>
                    {cities}
                  </span>
                  <strong>
                    Take Virtual Tour <Icon name="arrow-right" />
                  </strong>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
const stats = [
  [74, "%", "OCD Symptom Reduction", "25–50%"],
  [23, " points", "Psychosis Symptom Reduction", "15–20 points"],
  [100, "%", "Safe alcohol detox at discharge", "score under 10"],
];
function About() {
  return (
    <section>
      <div className="wrap">
        <div className="eyebrow">About Sukoon</div>
        <div className="row about">
          <div className="two">
            <h2>
              Psychiatric care in India has a new standard.
              <br />
              We built it.
            </h2>
          </div>
          <div className="two">
            <p>
              At Sukoon Health, recovery is guided by science, experience, and a
              commitment to better outcomes.
            </p>
            <p>
              Our approach is built around internationally recognized clinical
              standards, structured care, and outcomes that help us continually
              strengthen the way we care for every person.
            </p>
            <p>Here is what that looks like.</p>
          </div>
        </div>
        <div className="row stagger">
          {stats.map(([num, suffix, label, benchmark]) => (
            <div className="third" key={label}>
              <div className="stat dark card">
                <strong>
                  <Counter value={num} />
                  {suffix}
                </strong>
                <b>{label}</b>
                <div>
                  Global standard: <b>{benchmark}</b>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="note">
          *Based on internal outcome evaluations, treatment observations, and
          patient feedback.
        </p>
        <Button
          href="https://drive.google.com/file/d/1UOOnVoEcpQ53vy0ZE4AU9DDEeiOx-SqK/view"
          arrow
        >
          Learn More
        </Button>
      </div>
    </section>
  );
}
function Treatments() {
  return (
    <>
      <section className="treat">
        <div className="wrap">
          <h2>Our Clinical Expertise</h2>
          <p className="subtitle">
            We specialise in inpatient psychiatric care for severe mental health
            disorders in India.
          </p>
          <div className="row stagger">
            {expertise.map(([title, url]) => (
              <div key={title} className="third">
                <Button href={url} size="lg" arrow>
                  {title}
                </Button>
              </div>
            ))}
          </div>
          <Button href="/disorders/" arrow>
            Explore More
          </Button>
        </div>
      </section>
      <section className="models dark">
        <div className="wrap">
          <h2>Our Evidence-Based Models</h2>
          <p className="subtitle">
            Introducing our four-phase, evidence-based pathways for psychiatric
            and addiction recovery.
          </p>
          <div className="row stagger">
            {[
              [
                "Acute Psychiatry Care Model",
                "A2R+",
                "Acute to Recovery Plus",
                a2r,
              ],
              ["De-addiction Care Model", "D2R+", "Detox to Relapse-Free", d2r],
            ].map(([label, title, sub, url]) => (
              <div key={title} className="two">
                <div className="card model">
                  <div className="eyebrow">{label}</div>
                  <h3>{title}</h3>
                  <p className="subtitle">{sub}</p>
                  <Button
                    aria-label={"Learn more about " + title}
                    href={url}
                    arrow
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
const emergency = [
  ["clock", "24x7 Emergency Services"],
  ["users", "Safe & dignified retrievals by trained experts"],
  ["briefcase", "Led by Consultant Psychiatrists 24x7"],
  ["hospital", "Walk-in emergencies"],
  [
    "calendar",
    "Time-bound intimations to the Mental Health Regulation Board (MHRB)",
  ],
  ["shield", "Clinically & legally vetted protocol"],
];
function Mera() {
  return (
    <section className="warm">
      <div className="wrap">
        <div className="dark mera">
          <h2>MERA Sukoon</h2>
          <p className="subtitle">
            24x7 Mental Health Emergency Response &amp; Admission Services
          </p>
          <p>
            Compliant with the{" "}
            <a href="https://www.indiacode.nic.in/bitstream/123456789/2249/1/A2017-10.pdf">
              Mental Healthcare Act 2017
            </a>
            , MERA Sukoon combines clinical expertise with structured protocols
            for all mental health emergencies*.
          </p>
          <ul className="row stagger">
            {emergency.map(([icon, title]) => (
              <li className="third" key={title}>
                <div>
                  <Icon name={icon} />
                  {title}
                </div>
              </li>
            ))}
          </ul>
          <div className="call">
            <Button variant="danger" href={phone}>
              <Icon name="phone" />
              Call Now
            </Button>
            <p>
              *Psychiatric emergencies include acute distress, self-harm
              tendencies, emotional outbursts, panic attacks, violence and
              aggression or self-neglect (not eating or drinking). Reach out to
              learn more.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default function Home({ data }) {
  const root = useRef(null),
    dialog = useRef(null);
  const consult = () => dialog.current.showModal();
  useReveals(root);
  return (
    <div ref={root} className="sk-home">
      <Header />
      <main id="content">
        <Hero consult={consult} />
        <Care />
        <About />
        <Experts
          groups={data.allStrapiMultidisciplinaryTeam.nodes}
          members={data.allStrapiTeamMember.nodes}
          consult={consult}
        />
        <Treatments />
        <Mera />
        <section>
          <div className="wrap">
            <div className="row coverage">
              <div className="five">
                <h2>Cashless Mental Health Insurance Coverage</h2>
                <p>Empanelled with all major insurance providers</p>
              </div>
              <div className="seven">
                <div className="insurers">
                  {insurers.map(([name, url]) => (
                    <img key={name} src={url} alt={name} loading="lazy" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <Centres />
        <section className="video">
          <div className="wrap">
            <div className="eyebrow">State of the Art Infrastructure</div>
            <h2 className="heading">Your Place To Recover</h2>
            <iframe
              src="https://www.youtube.com/embed/wuPzvQzU3Qs?start=6&rel=0&modestbranding=1"
              title="Explore Sukoon Health facilities"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </section>
        <Perspectives />
        <Blogs posts={data.allStrapiBlog.nodes} />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Consultation dialog={dialog} />
    </div>
  );
}
