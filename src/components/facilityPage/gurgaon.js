// eslint-disable-next-line no-unused-vars
import React from "react";
import FacilitiesHeaderCard from "../facilitiesHeaderCard";
import CommonFacilities from "./commonFacilities";
import Gurgaon_blur from "../../images/facilities/gurgaon-bg.jpg";
import ResponsiveBg from "../../images/facilities/gurgaon-mob.jpg";
import { gurgaonFaqArray } from "../../newDesignComponents/arrayNewData/faqArrayData";
import { testmonialsArrGurgaon } from "../../newDesignComponents/arrayNewData/arrayNewData";

export default function GurgaonPageComponent() {
  return (
    <main>
      <FacilitiesHeaderCard
        headerImage={Gurgaon_blur}
        title="Sukoon Psychiatry Hospital in Gurgaon"
        description={"Recovery can feel overwhelming alone. At our psychiatric hospital in Gurgaon, a caring team stands beside you from your first call to the day you go home."}
        trustIndicators={["ET Best Mental Healthcare Hospital 2022, 2023", "170+ people, independently validated outcomes", "24/7 medical supervision", "Fully confidential"]}
        responsiveImage={ResponsiveBg}
        locationUrl={"https://g.co/kgs/RR7Lgvb"}
        facilitiesPageProp
      />
      <CommonFacilities
        title="Gurgaon"
        ytUrl="https://www.youtube.com/embed/_G-RS7ZfrFs?si=iadvBk9dOhLycZwQ"
        faqArrayProp={gurgaonFaqArray}
        testmonialsArr={testmonialsArrGurgaon}
        ytTitle="Take A Virtual Tour"
        ytSubTitle="Check out our thoughtfully designed psychiatric hospital in Gurgaon. Watch our facility walkthrough!"
      />
    </main>
  );
}
