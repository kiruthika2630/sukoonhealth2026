// eslint-disable-next-line no-unused-vars
import React from "react";
import FacilitiesHeaderCard from "../facilitiesHeaderCard";
import CommonFacilities from "../facilityPage/commonFacilities";
import Hyderabad_banner from "../../images/facilities/hyd-images/hyderabad-hero.jpg";
import ResponsiveBg from "../../images/facilities/hyd-images/hyderabad-hero-mobile.jpg";
import { hyderabadFaqArray } from "../../newDesignComponents/arrayNewData/faqArrayData";
import { testmonialsArrHyderabad } from "../../newDesignComponents/arrayNewData/arrayNewData";
export default function HyderabadPageComponent() {
  return (
    <main>
      <FacilitiesHeaderCard
        headerImage={Hyderabad_banner}
        title="Sukoon Psychiatry Hospital in Hyderabad"
        // subTitle="Acute care hospital at the heart of Gurgaon"
        description="Where recovery is not a solo effort but a team game. Explore high-quality residential and outpatient care at our psychiatric hospital in Hyderabad."
        trustIndicators={["ET Best Mental Healthcare Hospital 2022, 2023", "170+ people, independently validated outcomes", "24/7 medical supervision", "Fully confidential"]}
        responsiveImage={ResponsiveBg}
        locationUrl={"https://g.co/kgs/B91jiFU"}
        facilitiesPageProp
      />
      <CommonFacilities
        title="Hyderabad"
        ytUrl="https://www.youtube.com/embed/SUSKBOM9DyM?si=x7F6qrSymr6NHYxb"
        faqArrayProp={hyderabadFaqArray}
        testmonialsArr={testmonialsArrHyderabad}
        ytTitle="Take A Virtual Tour"
        ytSubTitle="Check out our thoughtfully designed psychiatric hospital in Hyderabad. Watch our facility walkthrough!"
      />
    </main>
  );
}
