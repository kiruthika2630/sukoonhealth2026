import React from "react";
import { Link } from "gatsby";
import OtherLayout from "../../layouts/otherLayout";
import { Seo } from "../SEO";
import { Button, Icon, Rail, booking, phone } from "../homeV22/ui";
import AllExperts from "../homeV22/AllExperts";
import { Faq, Perspectives } from "../homeV22/Collections";
import Centres from "../homeV22/Centres";
import { Contact } from "../homeV22/Contact";
import RecoveryStages, { D2RBadge } from "../homeV22/RecoveryStages";
import ClinicalReview from "../../newDesignComponents/therapists/sections/ClinicalReview";
import banner from "../../images/services/rehabilition_banner_web.jpg";
import physio from "../../images/services/service_physio.jpg";
import fitness from "../../images/services/service_fitness.jpg";
import yoga from "../../images/services/service_yoga.png";
import art from "../../images/services/service_art.jpg";
import guide from "../../newDesignImages/pdf/d2r.pdf";
import copy from "./content.json";
import "../../styles/therapistsPage.css";
import "./alcohol.scss";

const photos = [physio, fitness, yoga, art, banner];
const canonical = "https://www.sukoonhealth.com/rehabilitation-services/alcohol-deaddiction-in-india/";

function Hero() {
  return (
    <section className="therapists-hero dark">
      <img src={banner} alt="" className="therapists-hero-image" fetchpriority="high" />
      <div className="wrap therapists-hero-content">
        <nav aria-label="Breadcrumb" className="therapists-badge therapists-small">
          <Link to="/">Home</Link>
          <span>Services</span>
          <span>Rehabilitation Services</span>
          <span aria-current="page">Alcohol De-Addiction</span>
        </nav>
        <h1>{copy.hero}</h1>
        <p className="subtitle">{copy.intro}</p>
        <div className="actions">
          <Button href={phone} variant="light"><Icon name="phone" />Call Us</Button>
          <Button href={booking} variant="outline-light" arrow>Book Appointment</Button>
        </div>
        <ClinicalReview />
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="warm" aria-labelledby="rehab-benefits">
      <div className="wrap">
        <div className="heading">
          <h2 id="rehab-benefits">{copy.benefitsTitle}</h2>
          <p className="subtitle">{copy.benefitsIntro}</p>
        </div>
        <Rail kind="locations" label="rehabilitation benefits">
          {copy.benefits.map(({ title, description }, index) => (
            <article className="card benefit" key={title}>
              <img src={photos[index]} alt="" loading="lazy" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </Rail>
      </div>
    </section>
  );
}

export default function AlcoholRecovery() {
  return (
    <OtherLayout inlineCentres inlineContact>
      <div className="sk-home alcohol-recovery">
        <main className="therapist-page">
          <Hero />
          <Benefits />
          <section id="treatment" className="therapists-recovery">
            <div className="wrap therapy-stages">
              <D2RBadge />
              <h2>{copy.approach}</h2>
              <p className="subtitle therapists-intro">{copy.model}</p>
              <RecoveryStages stages={copy.stages} label="D2R+ recovery stages" />
              <div className="stage-foot">
                <a href={guide} target="_blank" rel="noopener noreferrer">
                  Read More About D2R+ <Icon name="arrow-right" />
                </a>
                <span>Detox to Relapse-Free · Four-stage model</span>
              </div>
            </div>
          </section>
          <AllExperts
            id="alcohol-experts"
            title={copy.team}
            description={<><strong>{copy.teamIntro}</strong><br />{copy.teamBody}</>}
            consult={() => document.getElementById("contact")?.scrollIntoView()}
          />
          <Centres title={copy.centres} intro={copy.centreIntro} limit={4} />
          <Perspectives title="Stories of Hope" eyebrow="Recovery stories" items={copy.stories} />
          <Faq id="faqs" items={copy.faqs} />
          <Contact intro={copy.contact} />
        </main>
      </div>
    </OtherLayout>
  );
}

export function Head() {
  return (
    <>
      <Seo title={copy.title} seoTitle={copy.title} description={copy.description}
        siteUrl={canonical} image={new URL(banner, canonical).href} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.sukoonhealth.com/" },
            { "@type": "ListItem", position: 2, name: "Alcohol De-Addiction", item: canonical },
          ],
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Alcohol De-Addiction",
          description: copy.description,
          provider: { "@type": "Organization", name: "Sukoon Health", url: "https://www.sukoonhealth.com/" },
          areaServed: "IN",
          url: canonical,
        })}
      </script>
    </>
  );
}
