// eslint-disable-next-line no-unused-vars
import React from "react";
import FacilitiesHeaderCard from "../facilitiesHeaderCard";
import CommonFacilities from "./commonFacilities";
import Chhatarpur_blur from "../../images/facilities/chattarpur-bg.webp";
import ResponsiveBg from "../../images/facilities/chattarpur-bg.webp";
import { chhatarpurFaqArray } from "../../newDesignComponents/arrayNewData/faqArrayData";
import { testmonialsArrChhatarpur } from "../../newDesignComponents/arrayNewData/arrayNewData";

export default function ChhatarpurPageComponent() {
  return (
    <main>
      <FacilitiesHeaderCard
        headerImage={Chhatarpur_blur}
        title="Sukoon De-addiction & Rehab Centre"
        // subTitle="India’s best rehabilitation centre in Delhi"
        description=""
        trustIndicators={["ET Best Mental Healthcare Hospital 2022, 2023", "170+ people, independently validated outcomes", "24/7 medical supervision", "Fully confidential"]}
        // subLine={`Still thinking it over? Don’t hesitate, just call us or <a href="https://sukoonhealth.com/contact/" target='_blank' rel="canonical">request at call back </a>, and we will
        // help you!`}
        responsiveImage={ResponsiveBg}
        locationUrl={"https://g.co/kgs/EkCpCuG"}
        facilitiesPageProp
      />
      <CommonFacilities
        title="Chhatarpur"
        ytUrl="https://www.youtube.com/embed/zohhS6tYkxU?si=T93paWxTJOfFcrCD"
        faqArrayProp={chhatarpurFaqArray}
        testmonialsArr={testmonialsArrChhatarpur}
        ytTitle="Take A Virtual Tour"
        ytSubTitle="Check out our thoughtfully designed rehabilitation centre in Chhatarpur. Watch our facility walkthrough!"
      />
    </main>
  );
}
