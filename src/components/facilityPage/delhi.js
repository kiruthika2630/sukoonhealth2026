// eslint-disable-next-line no-unused-vars
import React from "react";
import FacilitiesHeaderCard from "../facilitiesHeaderCard";
import CommonFacilities from "./commonFacilities";
import GK_blur from "../../images/facilities/delhi-bg.jpeg";
import ResponsiveBg from "../../images/facilities/delhi-bg.jpeg";
import { delhiFaqArray } from "../../newDesignComponents/arrayNewData/faqArrayData";
import { testmonialsArray } from "../../newDesignComponents/arrayNewData/arrayNewData";

export default function DelhiPageComponent() {
  return (
    <main>
      <FacilitiesHeaderCard
        headerImage={GK_blur}
        responsiveImage={ResponsiveBg}
        title="Sukoon Centre for Mental Health-Outpatient Facility in South Delhi"
        description="Situated in Greater Kailash, Sukoon Centre for Mental Health specialises in <a href='/mental-health-consultation/clinical-psychologists-in-india/' target='_blank'>outpatient</a> treatments to manage everyday mental health diagnoses such as anxiety, depression, OCD and more. Our multidisciplinary team of experienced psychiatrists, clinical psychologists, and therapists in Delhi collaborate to create personalised evidence-based treatment plans to provide the highest quality of care. We offer both in-person and online consultations that are easily accessible here or by telephone."
        facilitiesPageProp
        locationUrl={"https://g.page/r/CZt79CSgsHVnEAI"}
        pageTitle="Delhi"
      />
      <CommonFacilities
        title="Delhi"
        ytUrl="https://www.youtube.com/embed/s7xnxvQS_SE?si=kY7Yz-oHbPBmkgq8"
        faqArrayProp={delhiFaqArray}
        testmonialsArr={testmonialsArray}
        ytTitle="Evidence-based treatment delivered with care"
        ytSubTitle="At Sukoon, we believe in providing the best clinical care with transparency, dignity, and confidentiality. Visit our centre and learn more about us."
      />
    </main>
  );
}
