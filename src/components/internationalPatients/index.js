import React, { useRef } from "react";
import { Link } from "gatsby";
import { Button, Icon, phone } from "../homeV22/ui";
import AllExperts from "../homeV22/AllExperts";
import { Faq } from "../homeV22/Collections";
import { EnquiryForm } from "../getInTouch/detailsAndForm";
import { facilitiesData } from "../facilities/facilitiesData";
import hero from "../../images/internationalPatients/ip_bg.jpg";
import mobileHero from "../../images/internationalPatients/ip_resp_bg.jpg";
import family from "../../images/patientsCare/patient-bg.jpg";
import hyderabad from "../../images/homePage/hyd-facility.webp";
import copy from "./content.json";
import "../disordersLanding/landing.scss";
import "../getInTouch/contact.scss";
import "./international.scss";

const serviceIcons = ["message", "heart", "hospital"];

function Services({ consult }) {
  return (
    <section aria-label="International care services">
      <div className="wrap row-container">
        <div className="row">
          {copy.services.map(({ title, body }, index) => (
            <div className="third" key={title}>
              <article className="card service-card">
                <span className="disk"><Icon name={serviceIcons[index]} /></span>
                <h2>{title}</h2>
                <p dangerouslySetInnerHTML={{ __html: body }} />
              </article>
            </div>
          ))}
        </div>
        <div className="center">
          <Button onClick={consult} arrow>Book Free Consultation</Button>
        </div>
      </div>
    </section>
  );
}

function TravelSupport() {
  return (
    <>
      <section className="warm">
        <div className="wrap">
          <div className="expert-intro">
            <h2>Amenities for International Patient Care</h2>
            <p className="subtitle">{copy.amenitiesIntro}</p>
          </div>
          <ul className="amenities">
            {copy.amenities.map((item) => (
              <li key={item}><Icon name="check-circle" />{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section id="plan-your-visit">
        <div className="wrap">
          <div className="family-care">
            <img src={family} alt="" loading="lazy" />
            <div>
              <span className="eyebrow">Plan your visit</span>
              <h2>Patient and Family Care</h2>
              <p className="subtitle">{copy.family}</p>
            </div>
          </div>
          <div className="travel-checklist">
            {copy.steps.map(({ title, items }, index) => {
              const List = index === 0 ? "ol" : "ul";
              return (
                <div className="card" key={title}>
                  <h3>{title}</h3>
                  <List>
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </List>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

function Facilities() {
  return (
    <section id="facilities">
      <div className="wrap">
        <h2 className="heading">Our Facilities</h2>
        <div className="row">
          {facilitiesData.map(({ title, imagePath, subtitle, description, urlPath }) => (
            <div key={urlPath} className="split">
              <article className="card facility-card">
                <img src={urlPath.endsWith("hyderabad") ? hyderabad : imagePath} alt="" loading="lazy" />
                <div>
                  <h3>{title}</h3>
                  <strong>{subtitle}</strong>
                  <p>{description}</p>
                  <Link className="sk-btn sk-btn--secondary" to={urlPath.toLowerCase() + "/"}>
                    Read More <Icon name="arrow-right" />
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function InternationalPatients({ faqArrayProp }) {
  const dialog = useRef(null);
  const consult = () => dialog.current.showModal();
  return (
    <div className="sk-home international-page">
      <main>
        <section className="expert-banner dark">
          <picture>
            <source media="(max-width: 767px)" srcSet={mobileHero} />
            <img src={hero} alt="" fetchpriority="high" />
          </picture>
          <div className="wrap">
            <h1>International Patient Services</h1>
            <p className="subtitle">{copy.intro}</p>
            <div className="actions">
              <Button id="virtual_consultation" variant="light" onClick={consult} arrow>
                Book Free Consultation
              </Button>
              <Button href={phone} variant="outline-light"><Icon name="phone" />Call Us</Button>
            </div>
          </div>
        </section>
        <Services consult={consult} />
        <TravelSupport />
        <AllExperts
          title="Meet Our Experts"
          description="Our experienced psychiatrists, psychologists, doctors, and counsellors are committed to your recovery."
          consult={consult}
        />
        <Facilities />
        <Faq items={faqArrayProp} />
      </main>
      <div className="sk-home contact-landing">
        <dialog className="modal" ref={dialog} aria-labelledby="enquiry-title">
          <button className="close" aria-label="Close consultation" onClick={() => dialog.current.close()}>
            <Icon name="x" />
          </button>
          <EnquiryForm virtual />
        </dialog>
      </div>
    </div>
  );
}
