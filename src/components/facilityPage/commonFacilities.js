import React from "react";
import {
  DelhiHealthStudioFlower,
  FacilitiesOverflowWrapper,
  SingleSectionWrapper,
} from "../../styles/homePageStyle";
import ExperienceSection from "../experience";
import VideoSukoon from "../videoSukoon";
import AwardSection from "../facilities/awardSection";
import Faq from "../../newDesignComponents/faq";
import DelhiRoomAndSuites from "../facilitiesCommon/delhiRoom&Suites";
import Dining from "../facilitiesCommon/dining";
import SpaComponent from "../facilitiesCommon/spa";
import GurgaonChhatarpurActivities from "../gurgaonActivities";
import OurTestiMonial from "../../newDesignComponents/ourTestimonials";
import ResidentLoungesComponent from "../residentLounges";
import ChhatarpurActivities from "../chhatarpurActivities";
import ChhatarpurOutDoor from "../chhatarpurOutdoor";
import ChhatarpurCommonSpace from "../chhatarpurCommonSpaces";
import ChhatarpurHealthStudio from "../chhatarpurHealthStudio";
import MedantaComponent from "../../newDesignComponents/medanta";
import Experts from "../../newDesignComponents/experts";

const commonArray = [
  {
    name: "Rooms & Suites",
    id: "roomSuites",
  },
  {
    name: "Common Spaces",
    id: "commonSpaces",
  },
  {
    name: "Health & Well-being Studios",
    id: "healthStudio",
  },
  {
    name: "Outdoor Spaces",
    id: "outdoorSpaces",
  },
];
const DelhicommonArray = [
  {
    name: "Outpatient Services",
    id: "outpatient_services",
  },
  {
    name: "rTMS Treatment in Delhi",
    id: "rTMS Treatment in Delhi",
  },
  {
    name: "Video Consultation",
    id: "Video Consultation",
  },
  {
    name: "Waiting Area",
    id: "Waiting Area",
  },
];
const gurugancommonArray = [
  {
    name: "Rooms & Suites",
    id: "roomSuites",
  },
  {
    name: "Outpatient",
    id: "activities",
  },
  {
    name: "Services",
    id: "services",
  },
];
const commonFacilities = [
  {
    title: "Outpatient",
    nestedItem: [
      {
        name: "Psychiatry",
      },
      {
        name: "Clinical Psychology",
      },
      {
        name: "Talk Therapy",
      },

      {
        name: "Psychometric Assessments",
      },
      {
        name: "Occupational Therapy",
      },
    ],
    secondNestedItem: [
      {
        name: "Psycho-Oncology",
      },
      {
        name: "ECT",
      },
      {
        name: "Art-Based Therapy",
      },
      {
        name: "rTMS Treatment",
      },
      {
        name: "Remediation",
      },
    ],
  },
];

const gurgaonChhatarpurFacilities = [
  {
    title: "Residential",
    nestedItem: [
      {
        name: "Acute Psychiatry Care",
      },
      {
        name: "Psychiatric ICUs",
      },

      {
        name: "Geriatric Psychiatry",
      },
      {
        name: "Women Focused Care",
      },
      {
        name: "Child Psychiatry",
      },
      {
        name: "Sukoon at Home",
      },
    ],
  },
];
const chhatarpurFacilities = [
  {
    title: "Rehabilitation",
    nestedItem: [
      {
        name: "Alcohol De-addiction",
      },
      {
        name: "Drug De-addiction",
      },
      {
        name: "Substance De-addiction",
      },
      {
        name: "Habit De-addiction",
      },
    ],
  },
];
const chhatarpurServiceFacilities = [
  {
    title: "Rehabilitation",
    nestedItem: [
      {
        name: "Alcohol De-addiction",
      },
      {
        name: "Drug De-addiction",
      },
      {
        name: "Habit De-addiction",
      },
    ],
  },
];
const chhatarpurOutpatients = [
  {
    title: "Outpatient",
    nestedItem: [
      {
        name: "Psychiatry",
      },
      {
        name: "Clinical Psychology",
      },
      {
        name: "Cognitive Behavioural Therapy",
      },
      {
        name: "Online Consultations",
      },
      {
        name: "Art-Based Therapy",
      },
    ],
    secondNestedItem: [
      {
        name: "Occupational Therapy",
      },
      {
        name: "Physiotherapy",
      },
      {
        name: "Family Therapy",
      },
      {
        name: "Psychometric Assessments",
      },
      {
        name: "Relapse Prevention",
      },
    ],
  },
];
const hyderabadOutpatientNestedItem = [
  { name: "Psychometric Assessments" },
  { name: "Psychiatry" },
  { name: "Clinical Psychology" },
  { name: "Talk Therapy" },
  { name: "Occupational Therapy" },
];

const hyderabadOutpatientSecondNestedItem = [
  { name: "rTMS Treatment" },
  { name: "Psycho-Oncology" },
  { name: "ECT" },
  { name: "Art-Based Therapy" },
  { name: "Remediation" },
];

const hyderabadEmergencyFacility = {
  title: "24x7 Emergency",
  nestedItem: [
    { name: "Emergency Walk-ins" },
    { name: "Trained Retrieval Team" },
    { name: "24x7 Psychiatrist-led Care" },
    { name: "Verified Clinical & Legal Protocols" },
    { name: "Compliant with MHCA 2017" },
  ],
};


function getFacilityTabState(title) {
  if (["Gurgaon", "Bengaluru", "Hyderabad"].includes(title)) {
    let updatedCommonFacilities = [...commonFacilities];
    if (title === "Hyderabad") {
      updatedCommonFacilities = updatedCommonFacilities.map((facility) =>
        facility.title === "Outpatient"
          ? {
              ...facility,
              nestedItem: hyderabadOutpatientNestedItem,
              secondNestedItem: hyderabadOutpatientSecondNestedItem,
            }
          : facility
      );
      return {
        tabsMainArray: [...gurugancommonArray],
        variableFacilities: [
          ...gurgaonChhatarpurFacilities,
          hyderabadEmergencyFacility,
          ...chhatarpurFacilities.filter((f) => f.title !== "Rehabilitation"),
          ...updatedCommonFacilities,
        ],
      };
    }
    return {
      tabsMainArray: [...gurugancommonArray],
      variableFacilities: [
        ...gurgaonChhatarpurFacilities,
        ...chhatarpurFacilities,
        ...updatedCommonFacilities,
      ],
    };
  }
  if (title === "Chhatarpur") {
    return {
      tabsMainArray: [...commonArray],
      variableFacilities: [
        ...chhatarpurServiceFacilities,
        ...chhatarpurOutpatients,
      ],
    };
  }
  return {
    tabsMainArray: DelhicommonArray,
    variableFacilities: commonFacilities,
  };
}

export default function CommonFacilities(props) {
  const { title, ytUrl, faqArrayProp, ytTitle, ytSubTitle, testmonialsArr } =
    props;
  const initialTabState = React.useMemo(() => getFacilityTabState(title), [title]);
  const [tabsMainArray] = React.useState(initialTabState.tabsMainArray);
  const [variableFacilities] = React.useState(
    initialTabState.variableFacilities
  );
  const [tabIndex, setTabIndex] = React.useState(false);

  const isBrowser = typeof window !== "undefined";
  const TeamHandletab = React.useCallback((tabId) => {
    return tabId;
  }, []);
  const onScroll = () => {
    const scrollTop = isBrowser ? window.scrollY : "";
    setTabIndex(scrollTop > 600 ? true : false);
  };
  React.useEffect(() => {
    if (isBrowser) {
      window.addEventListener("scroll", onScroll);
      return () => {
        window.removeEventListener("scroll", onScroll);
      };
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const subTitleData = {};

  if (title === "Gurgaon") {
    subTitleData.title =
      "With a combined experience of over 75 years, our doctors are experts in the field of mental health. Our multidisciplinary team comprises psychiatrists, mental health counsellors, general physicians, art therapists, fitness therapists, visiting consultants, and clinical psychologists in Gurgaon.";
  } else if (title === "Bengaluru") {
    subTitleData.title =
      "With a combined experience of over 75 years, our doctors are experts in the field of mental health. Our multidisciplinary team comprises psychiatrists, mental health counsellors, general physicians, art therapists, fitness therapists, visiting consultants, and clinical psychologists in Bangalore.";
  } else if (title === "Hyderabad") {
    subTitleData.title =
      "With a combined experience of over 75 years, our doctors are experts in the field of mental health. Our multidisciplinary team comprises the psychiatrists in Hyderabad, along with mental health counsellors, general physicians, art therapists, fitness therapists, visiting consultants, and clinical psychologists in Hyderabad.";
  } else if (title === "Chhatarpur") {
    subTitleData.title =
      "Led by Dr. Jatin Tarwani, one of India's foremost addiction psychiatrists, our multidisciplinary team delivers personalised, coordinated care within a shared clinical framework.";
  } else {
    subTitleData.title =
      "With a combined experience of over 75 years, our clinicians are experts in the field of mental health. Our multidisciplinary team comprises psychiatrists, occupational therapists, general physicians, art therapists, fitness therapists, visiting consultants, and clinical psychologists in Delhi.";
  }
  return (
    <FacilitiesOverflowWrapper>
      <SingleSectionWrapper margin="0px" responsiveMargin="0px">
        <ExperienceSection
          title={title}
          tabsMainArray={tabsMainArray}
          showButton
          TeamHandletab={TeamHandletab}
          tabIndex={tabIndex}
          forGurugen={title === "Chhatarpur" ? false : true}
          newDesign
          variableFacilities={variableFacilities}
        />
      </SingleSectionWrapper>
      <>
          <SingleSectionWrapper id="roomSuites" margin="0" responsiveMargin="0">
            {title === "Delhi" && <DelhiRoomAndSuites />}
          </SingleSectionWrapper>{" "}
          {title === "Chhatarpur" ? (
            <SingleSectionWrapper
              id="commonSpaces"
              margin="0rem 0 2rem 0"
              responsiveMargin="0.5rem 0"
            >
              <ChhatarpurCommonSpace />
            </SingleSectionWrapper>
          ) : (
            ""
          )}
          {title === "Delhi" ? (
            <DelhiHealthStudioFlower></DelhiHealthStudioFlower>
          ) : (
            <>
              {" "}
              {title === "Chhatarpur" && (
                <SingleSectionWrapper
                  id="healthStudio"
                  margin="3rem 0 3rem"
                  responsiveMargin="0rem"
                >
                  <ChhatarpurHealthStudio />
                </SingleSectionWrapper>
              )}
            </>
          )}
          {title === "Chhatarpur" && (
            <>
              <SingleSectionWrapper id="outdoorSpaces" responsiveMargin="0rem">
                {title === "Chhatarpur" && <ChhatarpurOutDoor />}
              </SingleSectionWrapper>
              <SingleSectionWrapper
                id="dining"
                responsiveMargin="0rem 0 0.5rem 0"
                margin="0"
              >
                {title === "Chhatarpur" && <Dining />}
              </SingleSectionWrapper>
              <SingleSectionWrapper id="spa" responsiveMargin="0rem" margin="0">
                <SpaComponent arrFor={title} />
              </SingleSectionWrapper>
            </>
          )}
          {title === "Gurgaon" ||
          title === "Bengaluru" ||
          title === "Hyderabad" ? (
            <SingleSectionWrapper
              id="resident"
              margin="2rem 0"
              responsiveMargin="0"
            >
              <ResidentLoungesComponent title={title} />
            </SingleSectionWrapper>
          ) : (
            ""
          )}
          <SingleSectionWrapper id="activities" responsiveMargin="0rem">
            {title === "Gurgaon" ||
            title === "Bengaluru" ||
            title === "Hyderabad" ? (
              <GurgaonChhatarpurActivities
                forScreen="Chhatarpur"
                titleChangeFor={title}
              />
            ) : (
              ""
            )}
          </SingleSectionWrapper>
          <SingleSectionWrapper responsiveMargin="0rem" margin="0">
            {title === "Chhatarpur" && <ChhatarpurActivities />}
          </SingleSectionWrapper>
          {title !== "Hyderabad" && (
            <SingleSectionWrapper
              margin="2rem 0"
              responsiveMargin="2rem 0 1.5rem"
            >
              <VideoSukoon
                title={title}
                link={ytUrl}
                ytTitle={ytTitle}
                ytSubTitle={ytSubTitle}
              />
            </SingleSectionWrapper>
          )}
          {title === "Gurgaon" || title === "Chhatarpur" ? (
            <MedantaComponent title={title} />
          ) : null}
          <SingleSectionWrapper
            id="awards"
            margin="1rem 0"
            responsiveMargin="0"
          >
            <AwardSection
              key={title === "Chhatarpur" ? "chhatarpur-awards-revised" : title}
              title={title}
              descriptionText={
                title === "Bengaluru" ? "Sukoon Psychiatry Centres is awarded the ET Healthcare Awards for Excellence in Psychiatry 2026, 2023" : title === "Gurgaon" ? "Sukoon Psychiatry Centres has been consistently ranked as the best mental healthcare hospital in the country by the Economic Times (2023, 2022)." : title === "Chhatarpur" ? "Sukoon Psychiatry Centres is awarded the ET Healthcare Awards for Excellence in Psychiatry 2026/ 2023 ." : title === "Hyderabad"
                  ? "Sukoon Psychiatry Centres has been consistently ranked as the best mental healthcare hospital in the country by the Economic Times (2023, 2022)."
                  : "Sukoon Health Centres has been consistently ranked as the best mental healthcare hospital in the country by the <a href='https://health.economictimes.indiatimes.com/healthcare-awards2022/winners-list' target='_blank'>Economic Times</a> (2023, 2022). Our services are superior in every way as evidenced by our <a href='https://www.nabh.co/' target='_blank'  rel='nofollow'>NABH</a> accreditation and more."
              }
            />
          </SingleSectionWrapper>
          <SingleSectionWrapper responsiveMargin="1.5rem 0 0rem 0">
            <Experts subTitle={["Gurgaon", "Bengaluru", "Hyderabad"].includes(title) ? undefined : subTitleData.title} gurgaonHeading={["Gurgaon", "Bengaluru", "Hyderabad"].includes(title)} locationProp />
          </SingleSectionWrapper>
          <SingleSectionWrapper>
            <Faq bg={true} faqArrayProp={faqArrayProp} locationProp />
          </SingleSectionWrapper>
          {title === "Delhi" ? null : (
            <SingleSectionWrapper>
              <OurTestiMonial locationProp testmonialsArr={testmonialsArr} disorderPageSubTitle={title === "Chhatarpur" ? "A testament to our mental health treatments." : undefined} />
            </SingleSectionWrapper>
          )}
      </>
    </FacilitiesOverflowWrapper>
  );
}
