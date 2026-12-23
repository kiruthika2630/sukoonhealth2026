// eslint-disable-next-line no-unused-vars
import React from "react";
import FacilitiesHeaderCard from "../facilitiesHeaderCard";
import CommonFacilities from "../facilityPage/commonFacilities";
import Bangalore_blur from "../../images/facilities/bengaluru-facility/banner-web-bg.webp";
import ResponsiveBg from "../../images/facilities/bengaluru-facility/banner-mbl-bg.png";
import { bengaluruFaqArray } from "../../newDesignComponents/arrayNewData/faqArrayData";
import { testmonialsArrBengaluru } from "../../newDesignComponents/arrayNewData/arrayNewData";
export default function GurgaonPageComponent() {
  return (
    <main>
      <FacilitiesHeaderCard
        headerImage={Bangalore_blur}
        title="Sukoon Psychiatry Hospital in Bangalore"
        // subTitle="Acute care hospital at the heart of Gurgaon"
        description={"Where recovery is not a solo effort but a team game. Explore high-quality residential and outpatient care at our Psychiatric Hospital in Bangalore."}
        trustIndicators={["ET Best Mental Healthcare Hospital 2022, 2023", "170+ people, independently validated outcomes", "24/7 medical supervision", "Fully confidential"]}
        responsiveImage={ResponsiveBg}
        locationUrl={"https://g.co/kgs/DmSB1Pm"}
        facilitiesPageProp
      />
      <CommonFacilities
        title="Bengaluru"
        ytUrl="https://www.youtube.com/embed/SUSKBOM9DyM?si=x7F6qrSymr6NHYxb"
        faqArrayProp={bengaluruFaqArray}
        testmonialsArr={testmonialsArrBengaluru}
        ytTitle="Take A Virtual Tour"
        ytSubTitle="Check out our thoughtfully designed psychiatric hospital in Bengaluru. Watch our facility walkthrough!"
      />
    </main>
  );
}
