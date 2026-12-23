import React, { useRef, useState } from "react";
import { Button, Icon } from "../homeV22/ui";
import { Faq } from "../homeV22/Collections";
import { board } from "./board";
import lounge from "../../images/chattarpur-location/lounge.jpg";
import vision from "../../newDesignImages/vision/vision.png";
import mission from "../../newDesignImages/vision/mission.png";
import "../disordersLanding/landing.scss";
import "./about.scss";

const facilities = [
  [
    "Gurgaon",
    "Sukoon Psychiatry Centre, Gurugram",
    "/psychiatric-hospital-in-gurgaon/",
  ],
  [
    "Bengaluru",
    "Sukoon Psychiatry Centre, Bengaluru",
    "/psychiatric-hospital-in-bengaluru/",
  ],
  [
    "Chattarpur, New Delhi",
    "Sukoon Recovery Centre, Chhatarpur, New Delhi",
    "/rehabilitation-centre-in-delhi/",
  ],
  [
    "Hyderabad",
    "Sukoon Psychiatry Centre, Hyderabad",
    "/psychiatric-hospital-in-hyderabad/",
  ],
];

function Facilities() {
  const [active, select] = useState(0);
  const [, name, href] = facilities[active];
  const destination = encodeURIComponent(name);
  return (
    <section className="warm" id="facilities">
      <div className="wrap">
        <h2 className="heading">Our Facilities</h2>
        <div className="tabs" role="group" aria-label="Choose a centre">
          {facilities.map(([city], i) => (
            <button
              key={city}
              aria-pressed={active === i}
              onClick={() => select(i)}
            >
              {city}
            </button>
          ))}
        </div>
        <div className="card about-map">
          <iframe
            title={name}
            loading="lazy"
            src={
              "https://www.google.com/maps?q=" + destination + "&output=embed"
            }
            allowFullScreen
          />
          <div>
            <h3 aria-live="polite">{name}</h3>
            <div className="actions">
              <Button href={href} arrow>
                Visit The Centre
              </Button>
              <Button
                variant="secondary"
                href={
                  "https://www.google.com/maps/dir/?api=1&destination=" +
                  destination
                }
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="pin" /> Get Directions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AdvisoryBoard() {
  const dialog = useRef(null);
  const [profile, setProfile] = useState(null);
  return (
    <section>
      <div className="wrap">
        <h2 className="heading">Meet Our Clinical Advisory Board Members</h2>
        <div className="about-pair">
          {board.map((member) => (
            <article className="card about-member" key={member.name}>
              <img src={member.path} loading="lazy" alt={member.name} />
              <div>
                <div className="eyebrow">{member.position}</div>
                <h3>{member.name}</h3>
                <p>
                  {member.title} · {member.experience} years
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  arrow
                  onClick={() => {
                    setProfile(member);
                    dialog.current.showModal();
                  }}
                >
                  View Profile
                </Button>
              </div>
            </article>
          ))}
        </div>
        <dialog className="modal" ref={dialog} aria-labelledby="advisor-name">
          <div className="bio">
            <button
              className="close"
              aria-label="Close profile"
              onClick={() => dialog.current.close()}
            >
              <Icon name="x" />
            </button>
            {profile && (
              <>
                <h3 id="advisor-name">{profile.name}</h3>
                <b>{profile.position}</b>
                <p>{profile.bio}</p>
              </>
            )}
          </div>
        </dialog>
      </div>
    </section>
  );
}

function Resources({ title, subtitle, items, kind }) {
  const video = kind === "video";
  const press = kind === "media";
  if (!items.length) return null;
  return (
    <section className={video ? "warm" : ""}>
      <div className="wrap">
        <div className="expert-intro">
          <h2>{title}</h2>
          <p className="subtitle">{subtitle}</p>
        </div>
        <div className="about-resources">
          {items.map(({ Slug, image, url, title }) => (
            <a
              key={Slug}
              className="card location"
              href={press ? url : "/" + kind + "/" + Slug + "/"}
              target={press ? "_blank" : undefined}
              rel={press ? "noreferrer" : undefined}
            >
              <span className="talk-cover">
                {image?.url && <img loading="lazy" src={image.url} alt="" />}
                {video && (
                  <span className="disk">
                    <Icon name="play" />
                  </span>
                )}
              </span>
              <h3>{title}</h3>
              <strong>
                {video
                  ? "Watch Full Video"
                  : press
                    ? "Read Full Story"
                    : "Read More"}{" "}
                <Icon name="arrow-right" />
              </strong>
            </a>
          ))}
        </div>
        <div className="center">
          <Button variant="secondary" href={press ? "/media/" : "/blog/"} arrow>
            View All
          </Button>
        </div>
      </div>
    </section>
  );
}

export default function AboutUs({ faqs, news, posts, videos }) {
  return (
    <div className="sk-home about-landing">
      <main>
        <section className="expert-banner dark">
          <picture>
            <img
              src={lounge}
              alt="Common lounge at Sukoon Recovery Centre"
              fetchpriority="high"
            />
          </picture>
          <div className="wrap">
            <h1>About Us</h1>
            <p className="subtitle">
              At Sukoon, we are committed to reimagining the way mental
              healthcare is delivered in India.
            </p>
            <div className="actions">
              <Button variant="light" href="#contact" arrow>
                Connect With Us
              </Button>
              <Button variant="outline-light" href="#inside-sukoon">
                <Icon name="play" /> Virtual Tour
              </Button>
            </div>
          </div>
        </section>
        <section>
          <div className="wrap about-pair about-copy">
            <div>
              <h2>What We Do</h2>
              <p>
                Sukoon Health is India's leading mental health hospital chain,
                offering{" "}
                <a href="/psychiatric-services/acute-psychiatry-care/">
                  residential
                </a>{" "}
                and{" "}
                <a href="/mental-health-consultation/clinical-psychologists-in-india/">
                  outpatient
                </a>{" "}
                psychiatry,{" "}
                <a href="/mental-health-consultation/mental-health-counselling-services/">
                  psychology
                </a>{" "}
                and{" "}
                <a href="/rehabilitation-services/alcohol-deaddiction-in-india/">
                  de-addiction
                </a>{" "}
                services. We follow a personalised recovery model with the
                individual at the{" "}
                <a href="/rehabilitation-centre-in-delhi/">centre</a> of our
                care ecosystem.
              </p>
              <p>
                Our multidisciplinary <a href="/our-doctors/">team</a> includes
                psychiatrists, clinical psychologists, counsellors, psychiatric
                social workers, art therapists, nurses, general physicians and
                pharmacists. Together, they address every aspect of an
                individual's mental health with expertise and empathy.
              </p>
            </div>
            <div className="about-purpose warm">
              <h2>Our Purpose</h2>
              <p className="subtitle">
                We believe that everyone deserves access to high-quality,
                evidence-based, holistic care.
              </p>
            </div>
          </div>
        </section>
        <section className="warm">
          <div className="wrap">
            <div className="expert-intro">
              <div className="eyebrow">Vision and Mission</div>
              <h2>Why Choose Us?</h2>
            </div>
            <div className="about-pair">
              <article className="card specialty">
                <img
                  className="about-icon"
                  src={vision}
                  alt=""
                  loading="lazy"
                />
                <h3>Our Vision</h3>
                <p>
                  Sukoon’s vision is to lead a transformative movement in mental
                  healthcare, fostering a society where holistic well-being and
                  compassionate treatment are the rights of every individual.
                </p>
              </article>
              <article className="card specialty">
                <img
                  className="about-icon"
                  src={mission}
                  alt=""
                  loading="lazy"
                />
                <h3>Our Mission</h3>
                <p>
                  At Sukoon, our mission is to provide a holistic and
                  multi-disciplinary approach to treatment that enhances quality
                  of life and paves the path to lasting recovery.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="dark" id="inside-sukoon">
          <div className="wrap about-pair">
            <div>
              <h2>A Message From Our Team</h2>
              <p className="subtitle">
                Our goal at Sukoon is to provide the highest level of mental
                health care possible. We are proud to have guided over 75,000
                clients towards long-term recovery with our cutting-edge
                facilities and compassionate staff.
              </p>
            </div>
            <iframe
              title="Inside Sukoon"
              loading="lazy"
              src="https://www.youtube.com/embed/s7xnxvQS_SE"
              allowFullScreen
            />
          </div>
        </section>
        <AdvisoryBoard />
        <Facilities />
        <Resources
          kind="media"
          title="News and Media"
          subtitle="Discover Sukoon's presence in the media and stay informed about our journey in revolutionising mental health care in India."
          items={news}
        />
        <Faq items={faqs} id="faq" />
        <Resources
          kind="blog"
          title="Blog"
          subtitle="Read our recent blogs"
          items={posts}
        />
        <Resources
          kind="video"
          title="Learn About Mental Health with Our Experts"
          subtitle="We believe recovery begins with the right knowledge and compassion. Watch our experts talk about common mental health disorders and empower you with hope for your recovery journey."
          items={videos}
        />
      </main>
    </div>
  );
}
