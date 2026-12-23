import jatin from "../../images/disorders/dr_jatin.png";
import serenitySuite from "../../images/facilities/chhattarpur_rooms_suits/Serenity_1.png";
import tranquilityApartment from "../../images/facilities/chhattarpur_rooms_suits/Tranquility_2.png";
import sanctuaryResidence from "../../images/facilities/chhattarpur_rooms_suits/Sanctuary_1.png";
import therapyChambers from "../../images/facilities/chhatarpur-facility/chhatarpur_Common_spaces/Therapy-Chambers-web.jpg";
import clubHouse from "../../images/facilities/chhatarpur-facility/chhatarpur_Common_spaces/Club-House-web.jpg";
import library from "../../images/facilities/chhatarpur-facility/chhatarpur_Common_spaces/Library-web.jpg";
import artStudio from "../../images/facilities/chhatarpur-facility/chhatarpur_Common_spaces/Art-Studio-web.jpg";
import businessCentre from "../../images/facilities/chhatarpur-facility/chhatarpur_Common_spaces/Business-Centre-web.jpg";
import meditationRoom from "../../images/facilities/chhatarpur-facility/chhatarpur_Common_spaces/Meditation-Room-mob.jpg";
import gym from "../../images/facilities/chhatarpur-facility/health_studio/fully_equipped_1.jpg";
import yogaStudio from "../../images/facilities/chhatarpur-facility/health_studio/yoga_1.jpg";
import swimmingPool from "../../images/facilities/chhatarpur-facility/health_studio/swimming_1.jpg";
import physiotherapyRoom from "../../images/facilities/chhatarpur-facility/health_studio/physio_1.jpg";
import zenGarden from "../../images/facilities/OutdoorSpaces/zen-garden.png";
import britishLawn from "../../images/facilities/OutdoorSpaces/british-lawn.jpg";
import nursery from "../../images/facilities/OutdoorSpaces/nursery-garden.jpg";
import joggingTrail from "../../images/facilities/OutdoorSpaces/jogging-trail.webp";
import dining from "../../images/facilities/chhatarpur-facility/dining_cafe.jpg";
import spa from "../../images/facilities/chhatarpur-facility/spa_therapy.png";
import spaBathroom from "../../images/facilities/chhatarpur-facility/spa_fullsuite.jpg";

import hero from "../../images/chattarpur-location/hero.jpg";
import lounge from "../../images/chattarpur-location/lounge.jpg";

export const images = { hero, lounge, jatin };
export const contact = {
  phone: "+91 8448156500",
  tel: "tel:+918448156500",
  email: "care@sukoonhealth.com",
  maps: "https://g.co/kgs/EkCpCuG",
};
export const roomFeatures = [
  "Garden View",
  "King-size bed",
  "Study Area",
  "Lounge Seating",
  "Mini fridge",
  "Smart TV",
  "Walk-in showers",
  "High-speed Wifi",
  "Laundry",
  "Housekeeping",
  "Room service",
];
const apartmentFeatures = [
  "Pool and Garden view",
  "Ensuite Living Room",
  "King-size bed",
  "Study Area",
  "Walk-in-closet",
  "Mini fridge",
  "Smart TV",
  "Walk-in showers",
  "Vanity mirror",
  "High-speed Wifi",
  "Laundry",
  "Housekeeping",
  "Room service",
  "Fireplace",
];
export const facilities = [
  {
    id: "rooms",
    label: "Rooms & Suites",
    subtitle: "An environment built for comfortable rehab and recovery",
    description:
      "Recovery is supported not only by treatment but also by the environment in which it takes place. Our drug rehabilitation centre in Chhatarpur features a luxurious setting that combines comfortable living spaces with reflection and rehabilitation.",
    items: [
      {
        title: "Serenity Suites",
        image: serenitySuite,
        description:
          "Our drug & alcohol rehabilitation centre in India offers single-occupancy rooms with airy windows overlooking peaceful gardens, walk-in showers, Italian marble flooring, and ample closet space.",
        features: roomFeatures,
      },
      {
        title: "Tranquility Private Apartment",
        image: tranquilityApartment,
        features: apartmentFeatures,
      },
      {
        title: "Sanctuary Private Residence",
        image: sanctuaryResidence,
        features: [
          "Pool and Garden view",
          "Ensuite Terrace Garden",
          "Ensuite Living Room",
          "Ensuite Library",
          ...apartmentFeatures.slice(2, -1),
        ],
      },
    ],
  },
  {
    id: "common",
    label: "Common Spaces",
    subtitle: "Spaces for reflection and recovery",
    items: [
      {
        title: "Therapy Chambers",
        image: therapyChambers,
        description:
          "Set next to a tranquil pool, our therapy chambers provide a private and supportive environment for therapy, self-reflection, and recovery.",
      },
      {
        title: "Club House",
        image: clubHouse,
        description:
          "Relax, connect, or enjoy recreational activities including billiards, foosball, and board games.",
      },
      {
        title: "Library",
        image: library,
        description:
          "A good book can do wonders for your soul. Choose from a carefully curated collection of books, magazines, and newspapers to suit your preferences.",
      },
      {
        title: "Art Studio",
        image: artStudio,
        description:
          "Experience the power of creativity for self-expression at our rehabilitation centre under the guidance of our licensed Art-based Therapists. Dabble in painting, pottery, music, and dance in our art studio!",
      },
      {
        title: "Business Centre",
        image: businessCentre,
        description:
          "Stay connected to work even in the rehab facility. Access computers, video conferencing facilities, and dedicated workstations.",
      },
      {
        title: "Meditation Room",
        image: meditationRoom,
        description:
          "Recognise and experience the calming effects of mindfulness, guided by our highly trained professionals within the tranquil ambience of this dedicated space.",
      },
    ],
  },
  {
    id: "wellness",
    label: "Wellness Studios",
    subtitle: "Health and well-being studios",
    description:
      "Build mental wellness through our spaces designed for recovery. Our rehab centre’s health & well-being studio supports residents in reconnecting with their body and mind through therapeutic care.",
    items: [
      {
        title: "Fully Equipped Gym",
        image: gym,
        description:
          "A guided space for safe movement, strength building, and physical recovery support.",
      },
      {
        title: "Indoor & Outdoor Yoga Studio",
        image: yogaStudio,
        description:
          "A calm setting to improve flexibility, reduce stress, and support mind–body connection through therapeutic yoga.",
      },
      {
        title: "Swimming Pool",
        image: swimmingPool,
        description:
          "A supervised environment for gentle exercise, relaxation, and low-impact recovery movement.",
      },
      {
        title: "Physiotherapy Room",
        image: physiotherapyRoom,
        description:
          "Focused care for pain management, mobility support, and physical rehabilitation under expert supervision.",
      },
    ],
  },
  {
    id: "outdoor",
    label: "Outdoor Spaces",
    subtitle: "Calm surroundings for reflection and emotional wellbeing",
    description:
      "A rehab centre that feels open, not confined. These outdoor spaces offer calm surroundings where nature supports reflection, grounding, and emotional wellbeing.",
    items: [
      {
        title: "Japanese Zen Garden",
        image: zenGarden,
        description:
          "Sit in the garden or the verandah of our rehab centre to experience calmness and peace in our tranquil Zen garden.",
      },
      {
        title: "British Lawn",
        image: britishLawn,
        description:
          "Watch a diverse species of birds and relax while you enjoy a cup of tea under a canopy of trees.",
      },
      {
        title: "Nursery",
        image: nursery,
        description:
          "From relaxation and stress relief to formal therapist-directed programs, gardening boosts both your mental and emotional well-being.",
      },
      {
        title: "Jogging Trail",
        image: joggingTrail,
        description:
          "Enjoy a walk, jog, or run along our landscaped jogging trails that span across our alcohol rehabilitation centre.",
      },
      {
        title: "Dining",
        image: dining,
        description:
          "Our clinical nutritionist helps our rehab residents create personalised meal plans involving a freshly prepared variety of Indian and continental dishes.",
        features: [
          "Cafe",
          "Room Service",
          "Well-being Cafe",
          "Al-Fresco Dining",
        ],
      },
      {
        title: "Spa",
        image: spa,
        description:
          "Enjoy a complimentary massage every week from our licensed in-house massage therapists in our relaxing spa, which overlooks a private terrace garden.",
      },
      {
        title: "Full-suite spa bathroom",
        image: spaBathroom,
        description:
          "Experience the therapeutic benefits of water and rejuvenate your mind and body with our state-of-the-art jacuzzi, steam room, and showers.",
      },
    ],
  },
];
export const routine = [
  {
    title: "Yoga and movement",
    image: yogaStudio,
    description:
      "Expert-guided sessions adapted to each resident's needs, supporting physical wellbeing and emotional balance.",
  },
  {
    title: "Psychiatric consultation",
    image: therapyChambers,
    description:
      "Regular one-on-one sessions with your psychiatrist to monitor progress and refine your treatment plan.",
  },
  {
    title: "Cognitive exercises",
    image: library,
    description:
      "Structured mental exercises that support neurological recovery and sharpen focus.",
  },
  {
    title: "Nutritional meals",
    image: dining,
    description:
      "Personalised meal plans developed by our clinical nutritionist, tailored to your recovery goals.",
  },
  {
    title: "Psychotherapy",
    image: therapyChambers,
    description:
      "Safe, private sessions with your clinical psychologist to build resilience and develop coping skills.",
  },
  {
    title: "Creative therapies",
    image: artStudio,
    description:
      "Art, pottery, music, and movement — expressive outlets that support emotional processing and self-expression.",
  },
];
export const stages = [
  {
    title: "Detox",
    phase: "Acute Phase",
    icon: "shield",
    description:
      "Safely manages alcohol withdrawal symptoms under expert medical supervision.",
    points: [
      "24/7 medical care",
      "Vitals & mental health monitoring",
      "Supportive counselling & bio-psycho-social assessments",
    ],
  },
  {
    title: "Stabilisation",
    phase: "Post-Detox Phase",
    icon: "heart",
    description: "Restore physical and emotional balance post-detox.",
    points: [
      "Nutritional & physical rehabilitation",
      "Psychoeducation about addiction and triggers",
      "Personalised relapse prevention planning for alcohol addiction",
    ],
  },
  {
    title: "Embedding",
    phase: "Therapeutic Phase",
    icon: "people",
    description: "Build sustainable habits & emotional coping mechanisms.",
    points: [
      "Individual & group therapy",
      "Family counselling",
      "Behavioural modification for high-risk situations",
    ],
  },
  {
    title: "Relapse-Free",
    phase: "Maintenance Phase",
    icon: "leaf",
    description: "Maintain long-term recovery and reintegrate into daily life.",
    points: [
      "Long-term follow-up & booster sessions",
      "Peer support groups & mentorship programs",
      "Tailored sessions for community reintegration",
    ],
  },
];
export const activities = [
  "Swimming",
  "Badminton",
  "Mini Golfing",
  "Horticulture",
  "Archery",
  "Cooking classes",
  "Art classes",
  "Pottery",
  "Museum visits",
  "Nature walks",
];

export const faqs = [
  {
    question: "What is done in a rehabilitation centre?",
    answer:
      "An alcohol de-addiction & rehabilitation centre provides structured care for individuals experiencing addiction, mental health conditions, or challenges that affect daily functioning. Treatment may include psychiatric care, psychotherapy, medication management, occupational therapy and wellness programmes. And most importantly, an aftercare program for relapse prevention support.\nSukoon is a rehab & mental health hospital with a drug & alcohol rehabilitation centre in India, offering treatment plans tailored to each individual's unique recovery goals and needs.",
  },
  {
    question: "What is the difference between recovery and rehabilitation?",
    answer:
      "Rehabilitation is the structured treatment process that helps individuals improve their mental, emotional, and physical well-being through professional care and therapeutic support. \nRecovery is the ongoing journey of applying those skills and maintaining progress in everyday life. A rehabilitation programme provides the foundation for recovery, while recovery continues long after treatment ends.",
  },
  {
    question: "When should rehabilitation start?",
    answer:
      "Rehabilitation should begin as soon as symptoms, substance use, or behavioural challenges start affecting a person's health, relationships, or quality of life. \nEarly intervention often improves treatment outcomes and reduces the risk of long-term complications.\nWhether someone requires support from an alcohol rehabilitation centre or a drug rehabilitation centre, seeking help early can make recovery more effective and sustainable.",
  },
  {
    question: "Why do patients go to rehab?",
    answer:
      "People seek rehabilitation for many reasons, including alcohol dependence, substance use disorders, severe mental health conditions, recurring relapses, or difficulty coping with everyday responsibilities.\nA structured rehabilitation environment provides expert support, healthy routines, and evidence-based therapies that help individuals regain confidence, stability, and independence.",
  },
  {
    question:
      "Can you recommend top-rated mental health rehabilitation centers in India?",
    answer:
      "When evaluating rehabilitation centres, consider factors such as multidisciplinary clinical teams, evidence-based treatment approaches, accreditation, personalised care plans, and aftercare support.\nSukoon offers a rehab centre in India, with comprehensive rehabilitation services for addiction, mental health conditions, and dual-diagnosis treatment in a private and therapeutic setting.",
  },
  {
    question:
      "Which psychiatric hospitals in India are best for long-term treatment of schizophrenia, bipolar disorder, and severe depression?",
    answer:
      "Long-term treatment for conditions such as schizophrenia, bipolar disorder, and severe depression often requires psychiatric care, psychotherapy, rehabilitation, medication management, and psychosocial support.\nA specialised mental health rehabilitation centre can help individuals transition from acute treatment to long-term recovery by focusing on symptom management, daily living skills, and overall well-being.",
  },
  {
    question:
      "Which luxury residential rehabilitation centres in India offer private rooms, holistic therapy, and confidential treatment?",
    answer:
      "Luxury rehabilitation centres combine evidence-based clinical care with premium accommodation, holistic therapies, wellness programmes, and enhanced privacy.\nAs a rehab centre in Delhi, Sukoon offers private rooms, therapeutic spaces, recreational activities, and confidential care designed to support recovery with dignity and comfort.",
  },
  {
    question:
      "Which licensed rehabilitation centres near me offer inpatient admission with 24×7 medical supervision?",
    answer:
      "Searching for a rehabilitation centre near me? Look for a licensed facility that offers round-the-clock medical supervision, psychiatric support, nursing care, and personalised treatment programmes.\nInpatient rehabilitation can provide the structure, safety, and professional guidance needed for individuals recovering from addiction, severe mental health conditions, or co-occurring disorders.",
  },
];
