import React from "react";
import ServiceComponentData from "./serviceComponentData";
import ServiceData from "./serviceData";
import Faq from "../../newDesignComponents/faq";
import OurTestiMonial from "../../newDesignComponents/ourTestimonials";
import { Link } from "gatsby";
import {
  ServiceMobileTabWrapper,
  ServiceWebTabWrapper,
  ServicesFaq,
  ServiceTestimonial,
} from "./serviceStyle";

export default function ServicesPageComponent(props) {
  const { activeTab, faqArrayProp } = props;
  const [selectedTab] = React.useState(activeTab);

  const tabs = [
    {
      label: "Residential Services",
      to: "/psychiatric-services/acute-psychiatry-care/",
    },
    {
      label: "Rehabilitation Services",
      to: "/rehabilitation-services/alcohol-deaddiction/",
    },
    {
      label: "Outpatient Services",
      to: "/mental-health-consultation/clinical-psychologists-in-india/",
    },
  ];
  const reorderedTabs = [
    tabs[activeTab],
    ...tabs.slice(0, activeTab),
    ...tabs.slice(activeTab + 1),
  ];
  return (
    <main>
      <ServiceWebTabWrapper>
        {" "}
        <div className="service-tab-section">
          <Link
            className={`service-tab ${activeTab === 0 ? "active" : ""}`}
            to="/psychiatric-services/acute-psychiatry-care/"
          >
            Residential Services
          </Link>
          <Link
            className={`service-tab ${activeTab === 1 ? "active" : ""}`}
            to="/rehabilitation-services/alcohol-deaddiction/"
          >
            Rehabilitation Services
          </Link>
          <Link
            className={`service-tab ${activeTab === 2 ? "active" : ""}`}
            to="/mental-health-consultation/clinical-psychologists-in-india/"
          >
            Outpatient Services
          </Link>
        </div>
      </ServiceWebTabWrapper>
      <ServiceMobileTabWrapper>
        <div className="service-tab-section">
          {reorderedTabs.map((tab, index) => (
            <Link
              key={index}
              className={`service-tab ${index === 0 ? "active" : ""}`}
              to={tab.to}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </ServiceMobileTabWrapper>

      <ServiceComponentData
        activeTab={selectedTab}
        activeService={props.activeService}
        serviceInfo={ServiceData[selectedTab]}
      />
      {/* Always render below-the-fold sections in HTML so scroll-gated mounting
          does not insert large blocks above the footer (primary CLS driver). */}
      <ServicesFaq
        faqArrayProp={faqArrayProp}
        className={`${activeTab === 2 ? "outpatient" : ""}`}
      >
        <Faq faqArrayProp={faqArrayProp} />
      </ServicesFaq>
      <ServiceTestimonial>
        <OurTestiMonial />
      </ServiceTestimonial>
    </main>
  );
}
