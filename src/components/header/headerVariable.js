import MoreMenuImage from "../../images/header/moreMenu_1.svg";
import ServicesMenuImage from "../../images/header/servicesMenu.svg";
import FacilitiesMenuImage from "../../images/header/facilitiesMenu.svg";
import FacilitiesLocationImage from "../../images/header/location_header.svg";
import ConditionsMenuImage from "../../images/conditions-thumb.jpg";

const navLinks = [
  // {
  //   name: "Experts",
  //   link: "/our-doctors",
  // },
  {
    name: "Experts",
    img: FacilitiesMenuImage,
    link: "/our-doctors",
  },
  {
    name: "Services",
    img: ServicesMenuImage,
    link: "#",
    maxWidth: 400,
    imgWidth: "400px",
    imgHeight: "385px",
    subMenu: [
      {
        title: "Residential Services",
        link: "/psychiatric-services/acute-psychiatry-care",
        menus: [
          {
            title: "Acute Psychiatry Care",
            id: "acute",
            link: "/psychiatric-services/acute-psychiatry-care",
          },
          {
            title: "Intensive Care Unit",
            id: "intensive",
            link: "/psychiatric-services/psychiatric-intensive-care-unit",
          },
          {
            title: "Sukoon At Home",
            id: "sukoon",
            link: "/psychiatric-services/sukoon-at-home-care-clients",
          },
          {
            title: "Geriatric Psychiatry",
            id: "geriatric",
            link: "/psychiatric-services/geriatric-psychiatry",
          },
          {
            title: "Women Focused Care",
            id: "women",
            link: "/psychiatric-services/women-focused-care",
          },
          {
            title: "Child Psychiatry",
            id: "child",
            link: "/psychiatric-services/children-teens-mental-health-services",
          },
        ],
      },
      {
        title: "Rehabilitation Services",
        link: "/rehabilitation-services/alcohol-deaddiction",
        menus: [
          {
            title: "Alcohol Deaddiction",
            id: "alcohol",
            link: "/rehabilitation-services/alcohol-deaddiction",
          },
          {
            title: "Drug Deaddiction",
            id: "drug",
            link: "/rehabilitation-services/drug-deaddiction",
          },
          {
            title: "Habit Deaddiction",
            id: "habit",
            link: "/rehabilitation-services/habit-deaddiction",
          },
        ],
      },
      {
        title: "Outpatient Services",
        link: "/mental-health-consultation/clinical-psychologists-in-india",
        menus: [
          {
            title: "Clinical Psychology",
            id: "clinical",
            link: "/mental-health-consultation/clinical-psychologists-in-india",
          },
          {
            title: "Counselling Psychology",
            id: "counselling",
            link: "/mental-health-consultation/mental-health-counselling-services",
          },
          {
            title: "Art-Based Therapy",
            id: "art",
            link: "/mental-health-consultation/art-therapy-for-mental-health",
          },
          {
            title: "rTMS Treatments",
            id: "rTMS",
            link: "/mental-health-consultation/rtms-treatment-for-mental-health",
          },
          {
            title: "Remediation",
            id: "remediation",
            link: "/mental-health-consultation/cognitive-remediation-therapy",
          },
          {
            title: "Psychoanalytical Therapy",
            id: "psychoanalytical",
            link: "/mental-health-consultation/psychoanalytic-therapist-for-mental-health",
          },
          {
            title: "Occupational Therapy",
            id: "occupational",
            link: "/mental-health-consultation/occupational-therapy-treatment",
          },
          {
            title: "Psychiatry",
            id: "psychiatry",
            link: "/mental-health-consultation/psychiatric-treatment-in-India",
          },
          {
            title: "Psycho - Oncology",
            id: "psycho",
            link: "/mental-health-consultation/psycho-onocology-for-cancer",
          },
          {
            title: "Psychometric Testing",
            id: "psychometric",
            link: "/mental-health-consultation/psychometric-testing-for-mental-health",
          },
          {
            title: "Ketamine Infusion Therapy",
            id: "ketamine",
            link: "/mental-health-consultation/ketamine-infusion-therapy",
          },
          {
            title: "Electroconvulsive Therapy",
            id: "ect",
            link: "/mental-health-consultation/electro-convulsive-therapy",
          },
        ],
      },
    ],
  },
  {
    name: "Conditions",
    img: ConditionsMenuImage,
    link: "/disorders/",
    maxWidth: 700,
    imgWidth: "700px",
    imgHeight: "378px",
    subMenu: [
      {
        title: "Conditions",
        menus: [
          {
            title: "Alcohol Addiction",
            id: "alcohol-addiction",
            link: "/disorders/alcohol-deaddiction-centre-in-india",
          },
          {
            title: "Drug Addiction",
            id: "drug-addiction",
            link: "/disorders/drug-deaddiction-treatment-in-india",
          },
          {
            title: "Bipolar Disorder",
            id: "bipolar-disorder",
            link: "/disorders/bipolar-disorder/",
          },
          {
            title: "Depressive Disorder",
            id: "depressive-disorder",
            link: "/disorders/persistent-depressive-disorder-dysthymia",
          },
          {
            title: "Schizophrenia",
            id: "schizophrenia",
            link: "/disorders/schizophrenia-treatment-in-india",
          },
        ],
      },
    ],
  },
  {
    name: "Locations",
    img: FacilitiesLocationImage,
    link: "#",
    maxWidth: 700,
    imgWidth: "700px",
    imgHeight: "378px",
    subMenu: [
      {
        title: "Locations",
        menus: [
          {
            title: "Sukoon Psychiatry Centre - Gurgaon",
            link: "/psychiatric-hospital-in-gurgaon/",
          },
          {
            title: "Sukoon Recovery Centre - Chhatarpur",
            link: "/rehabilitation-centre-in-delhi",
          },
          // {
          //   title: "Sukoon Centre for Mental Health - Delhi",
          //   link: "/psychiatrist-in-delhi",
          // },
          {
            title: "Sukoon Psychiatry Centre - Bengaluru",
            link: "/psychiatric-hospital-in-bengaluru",
          },
          {
            title: "Sukoon Psychiatry Centre - Hyderabad",
            link: "/psychiatric-hospital-in-hyderabad/",
          },
        ],
      },
    ],
  },
  // {
  //   name: `${/*Suicide Help*/""}`,
  //   link: `${/*/suicide*/""}`,
  // },
  // {
  //   name: `${/*Insurance*/""}`,
  //   link: `${/*/insurance*/""}`,
  // },
  {
    name: "More",
    img: MoreMenuImage,
    link: "#",
    maxWidth: 700,
    imgWidth: "700px",
    imgHeight: "378px",
    subMenu: [
      {
        title: "More",
        menus: [
          {
            title: "About us",
            link: "/about-us",
          },
          {
            title: "Media",
            link: "/media",
          },
          {
            title: "Blog",
            link: "/blog",
          },
          // {
          //   title: "Careers",
          //   link: "/career",
          // },
          {
            title: "Whitepapers",
           link: "/whitepapers/",
          },
          { title: "Contact us",
            link: "/get-in-touch/",
          },
          {
            title: "FAQs",
            link: "/faqs",
          },
          {
            title: "International Patients",
            link: "/international-patient-services",
          },
        ],
      },
    ],
  },
  // {
  //   name: `${/*Suicide Help*/ ""}`,
  //   link: `${/*/suicide*/ ""}`,
  // },
  // // {
  // //   name: `${/*Insurance*/ ""}`,
  // //   link: `${/*/insurance*/ ""}`,
  // // },

  // {
  //   icon: true,
  // },
];

export { navLinks };
