import ProfileIcon from "../../images/insurance/profile.svg";
import NurseIcon from "../../images/insurance/nurse.svg";
import ResidentIcon from "../../images/insurance/resident.svg";
import HealthInsurance from "../../images/insurance/health-insurance.svg";

import MediAssit from "../../images/insuranceimages/Medi_Assist.webp";
import APA from "../../images/insuranceimages/plunes.png";
// import Aetna from "../../images/insuranceimages/citibank.webp";
import HDFC from "../../images/insuranceimages/HDFC-Ergo-logo.png";
// import Care from "../../images/insuranceimages/ICICI.webp";
// import IndusInd from "../../images/insuranceimages/IndusInd.webp";
import BajajAllianz from "../../images/insuranceimages/allianz.webp";
import SBI from "../../images/insuranceimages/logo_sbi.webp";

import { getUrlFromImportPath } from "../../utils/cloudinary";
import Hyderabad from "../../images/homePage/hyd-facility.webp";
import HyderabadResp from "../../images/homePage/hyd-facility-res.jpg";

import InfraConsultingBg from "../../images/ourInfra/consulting-chamber.webp";
import HousePharmacyBg from "../../images/ourInfra/house-chamber.webp";
import ModernResidenceBg from "../../images/ourInfra/modern-residence.webp";
import StateOfArtBg from "../../images/ourInfra/state-of-the-art.webp";
import ActivityAreaBg from "../../images/ourInfra/ActivityAreaBg.webp";

import Shradha from "../../images/doctors/Dr.Shradha.jpg";
import Piyush from "../../images/doctors/Piyush.jpg";

import Krishna from "../../images/doctors/Dr.V.S.Krishna.jpg";
import Zeeshan from "../../images/doctors/Dr.Zeeshan.jpg";
import Navya from "../../images/doctors/Navya.jpg";
import Rupika from "../../images/doctors/Rupika.jpg";

import Alok from "../../images/doctors/Alok.jpg";
import Mathew from "../../images/doctors/Mathew.jpg";
import Nachiket from "../../images/doctors/Nachiket.jpg";

import Somnath from "../../images/doctors/Somnath.jpg";

import Talveen from "../../images/doctors/Talveen.jpg";
import Anjali from "../../images/doctors/Anjali.jpg";
import Priyanka from "../../images/doctors/Priyanka.jpg";
import Neeru from "../../images/doctors/Neeru.jpg";

import Akshita from "../../images/doctors/Akshita.jpg";
import Aradhya from "../../images/doctors/aradhya.jpg";
import Jyoti from "../../images/doctors/Jyoti.jpg";
import Neha from "../../images/doctors/Neha.jpg";
import Sakshi from "../../images/doctors/Sakshi.jpg";
import Saumya_Dobhal from "../../images/doctors/Saumya_Dobhal.jpg";

import Ramya from "../../images/doctors/Ramya.jpg";
import Niharika from "../../images/doctors/Niharika.jpg";

import Emergency from "../../newDesignImages/merasukoon/emergency_services.svg";
import TrainedProfessional from "../../newDesignImages/merasukoon/trained_professional.svg";
import TwentyFourSeven from "../../newDesignImages/merasukoon/24_7.svg";
import ClinicalProtocol from "../../newDesignImages/merasukoon/clinical_protocol.svg";
import Complaint from "../../newDesignImages/merasukoon/complaint.svg";
import Walkin from "../../newDesignImages/merasukoon/walk_in.svg";

import EmergencyUsp from "../../images/insurance/emergency.jpg";
import SingleRoom from "../../images/insurance/single_room.jpg";
import GenderSpecific from "../../images/insurance/gender.jpg";
import Therapeutic from "../../images/insurance/Therapeutic.jpg";
import MajorInsurance from "../../images/insurance/major_insurance.jpg";
import HomeIcon from "../../newDesignImages/sitemap/home_icon.svg";

import SamplePdfFirst from "../../newDesignImages/pdf/a2r.pdf";
import SamplePdfSecond from "../../newDesignImages/pdf/d2r.pdf";
import BioMedicalWasteFirst from "../../newDesignImages/pdf/Bio-Medical-Waste-Report.pdf";

// Disorder Page
import Loss from "../../newDesignImages/treatment/loss.png";
import Craving from "../../newDesignImages/treatment/craving.png";
import Withdrawl from "../../newDesignImages/treatment/withdrawl.png";
import Neglecting from "../../newDesignImages/treatment/neglecting.png";
import Increasing from "../../newDesignImages/treatment/increasing.png";

import UpLine from "../../images/facilities/dailyRoutine/daily_routine_upper_line.svg";
import DownLine from "../../images/facilities/dailyRoutine/daily_routine_down_line.svg";

const Gurugon = getUrlFromImportPath(
  "../../newDesignImages/homepage/gurgaon-facility.webp"
);
const Bangalore = getUrlFromImportPath(
  "../../newDesignImages/homepage/bangalore-facility.webp"
);
const Chhatarpur = getUrlFromImportPath(
  "../../newDesignImages/homepage/chhatarpur-facility.webp"
);
const SouthDelhi = getUrlFromImportPath(
  "../../newDesignImages/homepage/south-Delhi-facility.webp"
);
const Jgu = getUrlFromImportPath("../../newDesignImages/homepage/jgu.webp");
const GurgaonResp = getUrlFromImportPath(
  "../../newDesignImages/homepage/gurgaon-facility-resp.png"
);
const BangaloreResp = getUrlFromImportPath(
  "../../newDesignImages/homepage/bangalore-facility-resp.png"
);
const ChhatarpurResp = getUrlFromImportPath(
  "../../newDesignImages/homepage/chhatarpur-facility-resp.png"
);
const SouthDelhiResp = getUrlFromImportPath(
  "../../newDesignImages/homepage/south-Delhi-facility-resp.png"
);
const JguResp = getUrlFromImportPath(
  "../../newDesignImages/homepage/jgu_resp.webp"
);

export const insuranceArray = [
  {
    src: EmergencyUsp,
    alt: "emergency",
    text: "24/7 Emergency Care",
    onClickModal: false,
  },
  {
    src: SingleRoom,
    alt: "atSukoon",
    text: "Single Rooms for Privacy & Comfort",
    onClickModal: false,
  },
  {
    src: GenderSpecific,
    alt: "gender",
    text: "Gender-Specific Floors",
    onClickModal: false,
  },
  {
    src: Therapeutic,
    alt: "atSukoon",
    text: "Therapeutic and Recreational Spaces",
    onClickModal: false,
  },
  {
    src: MajorInsurance,
    alt: "atSukoon",
    text: "All Major Insurance Accepted",
    onClickModal: false,
  },
];
export const insuranceImageArray = [
  {
    imagePath: HDFC,
    key: "HDFC",
    cusHeightData: "150px",
  },
  {
    imagePath: SBI,
    key: "SBI",
    cusHeightData: "50px",
  },
  {
    imagePath: APA,
    key: "Plunes",
    cusHeightData: "40px",
  },
  {
    imagePath: BajajAllianz,
    key: "Kotak",
    cusHeightData: "90px",
  },
  {
    imagePath: MediAssit,
    key: "medi assist",
    cusHeightData: "35px",
  },
  // {
  //   imagePath: IndusInd,
  //   key: "IndusInd",
  // },
  // {
  //   imagePath: Care,
  //   key: "ICICI",
  // },

  // {
  //   imagePath: Aetna,
  //   key: "CITI",
  // },
];

export const locationData = [
  {
    imagePath: Gurugon,
    path: "/psychiatric-hospital-in-gurgaon/",
    name: "Gurgaon",
    location: "Gurgaon",
    description:
      "Our <a href='https://www.nabh.co/' target='_blank'  rel='nofollow'>NABH</a>-accredited mental health hospital offers residential and outpatient services. It has psychiatric ICUs, 24*7 emergency care, and a female wing.",
    mapLocation: "https://maps.app.goo.gl/7jVvWo2WDCegpmBA9",
    responsiveImagePath: GurgaonResp,
  },
  // {
  //   imagePath: SouthDelhi,
  //   name: "New Delhi",
  //   path: "/psychiatrist-in-delhi",
  //   location: "New Delhi",
  //   description:
  //     "Located in GK I, our outpatient clinic provides psychiatric consults, rTMS, and therapy for all mental health concerns.",
  //   mapLocation: "https://maps.app.goo.gl/GQvFp1YfzKGzaeWG6",
  //   responsiveImagePath: SouthDelhiResp,
  // },
  {
    imagePath: Chhatarpur,
    name: "Chattarpur",
    location: "Chattarpur",
    path: "/rehabilitation-centre-in-delhi",
    description:
      "Our alcohol, substance, and habit rehabilitation facility is a safe space spread over an acre in Chattarpur Farms.",
    mapLocation: "https://maps.app.goo.gl/Z22PmQNytmYXfTnP6",
    responsiveImagePath: ChhatarpurResp,
  },
  {
    imagePath: Bangalore,
    name: "Bengaluru",
    location: "Bengaluru",
    path: "/psychiatrist-bengaluru",
    description:
      "Our Bengaluru hospital offers residential and outpatient services. It has psychiatric ICUs, 24*7 emergency care, and amenities for a comfortable stay.",
    mapLocation: "https://maps.app.goo.gl/jxqwkao9Y7ooBuJf7",
    responsiveImagePath: BangaloreResp,
  },
  {
    imagePath: Hyderabad,
    name: "Hyderabad",
    location: "Hyderabad",
    path: "/psychiatrist-hyderabad",
    description:
      "Our Hyderabad hospital offers residential and outpatient services. It has psychiatric ICUs, 24*7 emergency services, and amenities for a comfortable stay.",
    mapLocation: "https://maps.app.goo.gl/FvYrPc8Kk21xwSqF8",
    responsiveImagePath: HyderabadResp,
  },
  {
    imagePath: Jgu,
    name: "JGU",
    location: "JGU",
    path: "https://jgu.edu.in/proactive-mental-health-support/",
    description:
      "Our on-campus centre at O. P. Jindal Global University, Sonipat offers confidential therapy to help students with their academic and personal journeys.",
    mapLocation: "https://maps.app.goo.gl/AHAfszKhhzbMkJsR8",
    responsiveImagePath: JguResp,
  },
];

export const contentArray = [
  {
    title: "Single Rooms for Privacy & Comfort",
    subTitle:
      "Every patient at Sukoon enjoys a room to themselves, enhancing their sense of security and personal space.",
    bg: InfraConsultingBg,
  },
  {
    title: "Gender-Specific Floors",
    subTitle:
      "A female dedicated floor is created to provide a safe and comfortable environment that’s tailored to the unique needs of our patients.",
    bg: HousePharmacyBg,
  },
  {
    title: "Therapeutic and Recreational Spaces",
    subTitle:
      "We have dedicated spaces for art therapy, yoga and recreational activities which provide patients with outlets for expression and physical exercise.   ",
    bg: ModernResidenceBg,
  },
  {
    title: "State-of-the-Art Clinical Equipment",
    subTitle:
      "Along with a fully equipped psychiatric ICU, we also have the latest clinical technology ensuring that our patients receive cutting-edge care in an optimal setting. ",
    bg: StateOfArtBg,
  },
  {
    title: "Safety First",
    subTitle:
      "Our buildings incorporate essential safety features, such as anti-ligature fixtures/self-harm prevention systems, while maintaining a homelike and comfortable atmosphere. ",
    bg: ActivityAreaBg,
  },
];
export const testmonialsArray = [
  {
    headLetter: "N",
    title: "Narender Chauhan",
    content:
      "One of the top facilities for mental health therapy is Sukoon Health. Nice institution with excellent care and personalized support. Wonderful doctors, psychologists, therapists, and support workers in a great facility!",
  },
  {
    headLetter: "G",
    title: "Gagandeep",
    content:
      "Sukoon is, by far, one of the best mental health clinics in the whole of Delhi/NCR. The professionals are highly qualified and deeply understanding. If you or your loved ones are going through any mental or emotional issues, I would highly recommend this place.",
  },
  // {
  //   headLetter: "A",
  //   title: "Ajr Khan",
  //   content:
  //     "One of the best psychiatric hospital in Delhi Ncr, Mental health care is important for all of us and this hospital provides full care of its",
  // },
  {
    headLetter: "S",
    title: "Sikander Ray",
    content:
      "One of the best psychiatric hospitals in Delhi NCR, Sukoon goes above and beyond to get you started on your journey to full recovery.",
  },
  {
    headLetter: "S",
    title: "SD",
    content:
      "Truly amazing. Very contemporary and highly recommended doctors and staff. You'll be fine. Just give Sukoon a call. The mind can be treated, and why not get the best treatment available.",
  },
  {
    headLetter: "N",
    title: "Nikita Parekh",
    content:
      "This was the best decision to take my sister to Sukoon Hospital. The staff is well-groomed. And, I will never forget it. You guys cared, all the nurses were wonderful, the whole staff, everyone was so good.",
  },
  {
    headLetter: "D",
    title: "Delowar Hossain",
    content:
      "I had the most comfortable and a great stay at Sukoon. My therapy sessions and interaction with the psychiatrist was really insightful. I am proud that I chose Sukoon. Thank you Sukoon team!!!",
  },
  {
    headLetter: "A",
    title: "Anirudh Saini",
    content:
      "A millennial friendly space that perceives and deals with mental health in a progressive and organic way! They have the best doctors and cases are not made to feel like patients.",
  },
  {
    headLetter: "G",
    title: "Gaurav Yadav",
    content:
      "Nice facility with a great care and personalised assistance. Well cleaned and spacious rooms. 24* 7 doctors connect . Thank you for the great service.",
  },
];
export const testmonialsArrBengaluru = [
  {
    headLetter: "A",
    title: "Arun",
    content:
      "The treatment I received from Dr. Ravikumar Bellubbi was excellent and effective. My entire stay was for 15 days, and I was assisted by the staff every day. Thank you, team Sukoon, for everything.",
  },
  {
    headLetter: "K",
    title: "K. Khurrana",
    content:
      "An amazing center with great doctors. Felt like a safe, comfortable place to go for mental health treatments.",
  },
  {
    headLetter: "M",
    title: "M. Laskar",
    content:
      "I would say the entire team at Sukoon Health Bangalore is friendly and efficient. I had a great experience during my visit and would highly recommend it. Special thanks to Anant for providing me with complete insurance information and helping with the reimbursement process.",
  },
  {
    headLetter: "L",
    title: "L. Lucky  ",
    content:
      "Dr. Satish is well known for treating anxiety and panic disorders. His confidence in his patients is reassuring. Hats off to his caring and kind nature.",
  },
  {
    headLetter: "S",
    title: "S. Khan ",
    content:
      "I have been a patient at Sukoon, Bangalore and was very happy with my stay. Everyone is very compassionate and helpful. My treatment was very effective, and Dr. Sharan Roy Chowdhury is a caring and a good doctor.",
  },
  {
    headLetter: "A",
    title: "A. Mehta",
    content:
      "From the moment I stepped in, I was greeted with a warm smile by the receptionist. Dr. Smitha Manjunath answered all my questions patiently. There was minimal wait time and great care - I’ll definitely recommend Sukoon to others. Thank you, team.",
  },
  {
    headLetter: "N",
    title: "N. D.",
    content:
      "This isn’t just a hospital—it’s a place where you feel genuinely cared for. The doctors, therapists and staff provided great support. The facility is safe, with great processes in place, especially for women. The rooms are clean, the food is good, and the constant care and vigil makes it easy for both patients and their family.",
  },
  {
    headLetter: "P",
    title: "P. Kuman",
    content:
      "Very good hospital for mental health. Dr. Sharan Roy was very patient in understanding when my wife was going through a tough time. She had to be admitted for 7 days where the entire staff came together to give counselling sessions, yoga and art sessions. Even the nurses and night doctor were extremely helpful and polite. I can see a lot of improvement in my wife now.",
  },
  {
    headLetter: "A",
    title: "A. Madan",
    content:
      "I was admitted to Sukoon for a couple of weeks and had the most positive hospital experience possible. The care and support were excellent. I would highly recommend this center to anyone seeking psychiatric or clinical support.",
  },
  {
    headLetter: "S",
    title: "S. Salem",
    content:
      "This is a wonderful facility for people in distress. Mental health has always been associated with taboo. But at Sukoon, we never felt that we were different. A special thanks to Dr. Satish, Dr. Sharan and Dr. Megha and all the nursing staff for helping us.",
  },
  {
    headLetter: "P",
    title: "P. Chowdhury",
    content:
      "It was an incredible experience. The staff is always ready to assist round the clock with a smile. I never felt alone with them. Thank you, Dr. Satish for the friendly approach. I'm grateful for your consultation.",
  },
  {
    headLetter: "M",
    title: "M. Madiath",
    content:
      "During my stay, I availed the rTMS  facility at the clinic and it was done professionally and to my full satisfaction.",
  },
  {
    headLetter: "B",
    title: "B. Kale",
    content:
      "Beginning to end, the care provided led me to have a great experience. Dr. Satish is very humble, and Mr. Aswani has a helping nature towards others.",
  },
  {
    headLetter: "P",
    title: "P. Sanwal",
    content:
      "The facility is world-class, and the staff is quite helpful, cooperative and generous. A beautiful place to return to a healthy life.",
  },
];
export const testmonialsArrHyderabad = [
  {
    headLetter: "T",
    title: "Arjun T",
    content:
      "The treatment I received from Dr. Niveditha was effective. My entire stay was for 20 days, and I was supported by the staff every day. Thank you to Team Sukoon for everything.",
  },
  {
    headLetter: "R",
    title: "R. Balakrishna",
    content:
      "An amazing center with excellent doctors. It felt like a safe and comfortable place to go for my treatments.",
  },
  {
    headLetter: "P",
    title: "P. Reddy",
    content:
      "I would say the entire team at Sukoon Health goes out of their way for you. I had a great experience during my visit and would highly recommend it.",
  },
  {
    headLetter: "L",
    title: "L. Konda",
    content:
      "Dr. Niveditha is well known for treating mental disorders. Her confidence and experience is highly reassuring. Hats off to her attention to detail, and compassionate nature.",
  },
  {
    headLetter: "S",
    title: "S. Basavaraju",
    content:
      "I have been a patient at Sukoon and was very happy with my stay. Everyone is very compassionate and helpful. My treatment was very effective, and the entire clinical team is top notch!",
  },
];
export const testmonialsArrChhatarpur = [
  {
    headLetter: "A",
    title: "A. Lakshman",
    content:
      "Calling it a space for recovery is indeed right because it has everything that can help a person feel better. The treatment plans to all the amenities one needs, Sukoon has truly set the mark.",
  },
  {
    headLetter: "A",
    title: "A. Chopra",
    content:
      "Sukoon has been an invaluable support in my journey to overcome addiction. Their empathy, professional expertise and treatment plans made a world of difference. The team created a sense of trust that has been pivotal in my recovery. I'm deeply grateful for their unwavering support. Now I feel ready to embrace a healthy life.",
  },
  {
    headLetter: "J",
    title: "J. Skariah",
    content:
      "Enjoyed the environment at the facility. The staff are very helpful, and the center is well managed.",
  },
  {
    headLetter: "K",
    title: "K. Grover",
    content:
      "It was a life changing transformation. The doctors gave me hope and the coping strategies helped me beat my addiction. I completely suggest this facility to all seeking help.",
  },
  {
    headLetter: "P",
    title: "P. Prakash",
    content:
      "The first thing that took me by surprise was the infrastructure. The facility is extremely clean and the team is super professional. A peaceful environment truly justifies the name Sukoon.",
  },
  {
    headLetter: "S",
    title: "S. Kumar",
    content:
      "My experience was good. I was shocked at how delicious the food was. The F&B team was very cooperative.  The atmosphere was welcoming, and every staff member—from clinical and admin to housekeeping—was incredibly supportive.",
  },
  {
    headLetter: "B",
    title: "B. L. Meena",
    content:
      "Sukoon Rehab is just like a resort. It will surprise you. Will recommend to others too.",
  },
  {
    headLetter: "H",
    title: "H. Singh",
    content:
      "I love Sukoon. Such a nice and peaceful facility. I loved the infrastructure and staff coordination was also perfect.",
  },
  {
    headLetter: "S",
    title: "S. Banga",
    content:
      "My friend got a lot of help managing his addiction at this center. The changes I saw were real and impressive and it’s clear the team was dedicated to his recovery.",
  },
  {
    headLetter: "R",
    title: "R. Kumar",
    content:
      "It’s rare to find such great food at a hospital. The whole team—both clinical and kitchen—was extremely helpful. Plus, the environment there is truly beautiful.",
  },
];
export const testmonialsArrGurgaon = [
  {
    headLetter: "S",
    title: "SD",
    content:
      "If the mind can be treated, why not get the best treatment available? A contemporary hospital for mental health. Would highly recommend the doctors for your treatment. The staff was truly amazing too.",
  },
  {
    headLetter: "P",
    title: "P. Bhardwaj",
    content:
      "Last year I was admitted to this hospital and I felt better in the span of 10 days...Once I got discharged, I continued the medications at home. It is truly a good hospital for mental health. Thank you to my doctors and the entire team for their dedication and empathy. The days I was struggling were tough, but I will always be thankful to you all and your efforts.",
  },
  {
    headLetter: "M",
    title: "M. Sahewalla",
    content:
      "Amazing place with fantastic care. If you need special treatment and attention, Sukoon is the place to go. The doctors and nursing team are truly exceptional.",
  },
  {
    headLetter: "N",
    title: "N. Chauhan",
    content:
      "One of the top facilities for mental health therapy is Sukoon Health. Truly amazing Very contemporary and highly recommended doctors and staff. Nice institution with excellent care and individualised support. Well cleaned and spacious",
  },
  {
    headLetter: "N",
    title: "N. Parekh",
    content:
      "Taking my sister to Sukoon (for treatment) was the best decision. The staff was so professional. From doctors to nurses and the whole staff, you all cared so much. I will never forget this. Thank you!",
  },
  {
    headLetter: "A",
    title: "Anonymous",
    content:
      "I can't believe the recovery my daughter made was just in 3 weeks. The entire clinical team was extremely helpful throughout the treatment. I was so relieved that they had a female-only floor. Thank you so much.",
  },
  {
    headLetter: "G",
    title: "Gagandeep",
    content:
      "Sukoon is, by far, one of the best mental health clinics in the whole of Delhi NCR. The professionals are highly qualified and deeply understanding. Their warm and comforting nature helps not only to open up about our traumas, but also reminds us we are brave enough to face and overcome them.",
  },
  {
    headLetter: "P",
    title: "P. Solanki",
    content:
      "The sports staff were outstanding, and the clinical and kitchen teams went above and beyond. The entire environment was also lovely and well-maintained. Thank you, Sukoon, for everything!",
  },
  {
    headLetter: "A",
    title: "Arun",
    content:
      "The place feels just like home. The food is delicious, and the chefs do a great job. The rooms are really nice and always clean. Overall, it was a great experience.",
  },
  {
    headLetter: "T",
    title: "T. Bhargava",
    content:
      "A hospital that makes you feel at home? That’s hard to find. The environment is calm and quiet, and the therapists and staff take care of you 24/7. Definitely the best service you can get in Gurgaon.",
  },
  {
    headLetter: "Y",
    title: "Y. Sharma",
    content:
      "I got treated from Dr. Krishna Teja. He has massive knowledge in Psychiatry. Thank you for my treatment. I feel much better now.",
  },
  {
    headLetter: "S",
    title: "Saransh",
    content:
      "My entire stay was great. Amazing doctors, food and staff. Everyone is very caring and respectful.",
  },
  {
    headLetter: "R",
    title: "Rashmi",
    content:
      "I have enjoyed staying at Sukoon. The staff and nurses are very kind and caring. I specially wish to thank Dr. Rupika, Akshita and Priyanka for their continuous guidance and support. I will miss them.",
  },
  {
    headLetter: "A",
    title: "A. Aggarwal",
    content:
      "Very good, cooperative and understanding team of doctors and staff. Environment here is very positive. I enjoyed my stay here. Every person in contact helped me very well to overcome my situations.",
  },
  {
    headLetter: "A",
    title: "A. Jain",
    content:
      "I am truly grateful for the compassion and treatment and guidance that helped me through a tough time. The kindness, professionalism and dedication of the medical staff had a big impact on my recovery.",
  },
  {
    headLetter: "M",
    title: "M. Kennedy",
    content:
      "A good place to get better at if a person is going through any trauma or addiction. Clean and tidy hospital. The staff has phenomenal experience. The food was good too.",
  },
  {
    headLetter: "A",
    title: "Anonymous",
    content:
      "The main work of a nurse is to make the patient feel comfortable and take care of the patient. And they all did just that. So blessed to have them as my care team.",
  },
  {
    headLetter: "A",
    title: "Anonymous",
    content:
      "Extremely friendly and service oriented. Punctual and very caring throughout. Will always remember playing UNO with the staff when I was feeling low!",
  },
];
export const doctorTestmonialsArr = [
  {
    headLetter: "S",
    title: "Dr. Sowmya Krishna",
    designation: "Consultant Psychiatrist",
    communityName: "Green Oak Initiative",
    content:
      "Inpatient Psychiatry in India is always equated to an asylum kind of care but I have seen Sukoon and met with the founders, and their vision seems to be very aligned to what a lot of our patients want and what our families want.",
  },
  {
    headLetter: "K",
    title: "Dr. Kalyan Sundaram",
    designation: "Psychiatrist",
    communityName: "Richmond Fellowship Society",
    content:
      "Their centre in Bangalore is excellently located, it is quiet, very well planned, the furnishings are soft and gentle to the eyes - mental health needs places like these to provide the kind of environment that is conducive for recovery.",
  },
  {
    headLetter: "M",
    title: "Dr. Meena Gnanasekharan",
    designation: "Adolescent and Child Psychiatrist",
    communityName: "Reach Psychiatry",
    content:
      "We have been looking forward to a really nice facility for our patients to come to, get admitted,  get better and go home. Sukoon seems awesome.",
  },
  // {
  //   headLetter: "V",
  //   title: "Dr. Vipul Rastogi",
  //   designation: "Senior Consultant",
  //   communityName: "Neuropsychiatrist",
  //   content:
  //     "Quite a few of my patients have been admitted in Sukoon and I’ve received excellent feedback. From the time when the patients are admitted to the time they are discharged and even the post-admission plans have been very extensive.",
  // },
  {
    headLetter: "S",
    title: "Dr. Sachin Mangla",
    designation: "Consultant Psychiatrist",
    communityName: "Neuropsyschiatrist",
    content:
      "Sukoon has almost a 1:1 ratio with the infrastructure and the patient at almost every level. They always take their clinical decision by discussing amongst a multidisciplinary team of doctors, which is something unique.",
  },
];

export const footerData = [
  {
    title: "Our Locations",
    option: [
      {
        title: "Gurgaon ",
        link: "/psychiatric-hospital-in-gurgaon/",
      },
      {
        title: "Chattarpur, New Delhi",
        link: "/rehabilitation-centre-in-delhi/",
      },
      // {
      //   title: "Delhi",
      //   link: "/psychiatrist-in-delhi/",
      // },
      {
        title: "Bengaluru",
        link: "/psychiatrist-bengaluru/",
      },
      {
        title: "Hyderabad",
        link: "/psychiatrist-hyderabad/",
      },
    ],
  },
  {
    title: "Our Services",
    option: [
      {
        title: "Residential Services",
        link: "/psychiatric-services/acute-psychiatry-care",
      },
      {
        title: "Rehabilitation Services",
        link: "/rehabilitation-services/alcohol-deaddiction",
      },
      {
        title: "Outpatient Services",
        link: "/mental-health-consultation/clinical-psychologists-in-india",
      },
      {
        title: "International Patients",
        link: "/international-patient-services",
      },
    ],
  },
  {
    title: "Resources & Information",
    displayProp: true,
    option: [
      {
        title: "Our Experts ",
        link: "/our-doctors",
      },
      {
        title: "FAQs",
        link: "/faqs",
      },
      {
        title: "About Us ",
        link: "/about-us",
      },
      {
        title: "Contact Us",
        link: "/get-in-touch/",
      },
      {
        title: "Media",
        link: "/media",
      },
      {
        title: "Privacy Policy",
        link: "/privacy-policy",
      },
      {
        title: "Blog",
        link: "/blog",
      },
      {
        title: "Terms & Conditions",
        link: "/terms-and-condition",
      },
      {
        title: "Bio Medical Waste Report",
        link: "/bio-medical-waste",
      },
    ],
    option2: [
      {
        title: "FAQs",
        link: "/faqs",
      },
      {
        title: "Contact Us",
        link: "/get-in-touch/",
      },
      {
        title: "Privacy Policy",
        link: "/privacy-policy",
      },
      {
        title: "Terms & Conditions",
        link: "/terms-and-condition",
      },
    ],
  },

  // {
  //   title: "FAQs",
  //   link: "/faqs",
  //   font: 20,
  //   option: [
  //     {
  //       title: "FAQs",
  //       link: "/faqs",
  //     },
  //     {
  //       title: "Contact Us",
  //       link: "/get-in-touch/",
  //     },
  //     {
  //       title: "Privacy Policy",
  //       link: "/privacy-policy",
  //     },
  //     {
  //       title: "Terms & Conditions",
  //       link: "/terms-and-condition",
  //     },
  //   ],
  // },
];

export const notesList = [
  {
    title: "85K+",
    label: "People Treated",
  },
  {
    title: "4.8",
    label: "Overall Rating",
  },
  {
    title: "NABH",
    label: "Accredited",
  },
  {
    title: "ET Healthcare",
    label: "Awardee",
  },
];

export const menuData = [
  {
    title: "Home",
    url: "/",
  },
  {
    title: "Experts",
    url: "/our-doctors",
  },
  {
    title: "Services",
    subMenu: [
      {
        title: "Residential Services",
        link: "/psychiatric-services/acute-psychiatry-care",
      },
      {
        title: "Rehabilitation Services",
        link: "/rehabilitation-services/alcohol-deaddiction",
      },
      {
        title: "Outpatient Services",
        link: "/mental-health-consultation/clinical-psychologists-in-india",
      },
    ],
  },
  {
    title: "Conditions",
    url: "/disorders/",
    subMenu: [
      {
        title: "Alcohol Addiction",
        link: "/disorders/alcohol-deaddiction-centre-in-india",
      },
      {
        title: "Drug Addiction",
        link: "/disorders/drug-deaddiction-treatment-in-india",
      },
      {
        title: "Bipolar Disorder",
        link: "/disorders/bipolar-disorder/",
      },
      {
        title: "Depressive Disorder",
        link: "/disorders/persistent-depressive-disorder-dysthymia",
      },
      {
        title: "Schizophrenia",
        link: "/disorders/schizophrenia-treatment-in-india",
      },
    ],
  },
  {
    title: "Locations ",
    subMenu: [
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
        link: "/psychiatrist-bengaluru",
      },
      {
        title: "Sukoon Psychiatry Centre - Hyderabad",
        link: "/psychiatrist-hyderabad/",
      },
    ],
  },
  {
    title: "More",
    subMenu: [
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
{
  title: "Whitepapers",
  link: "/whitepapers/",
},      {
        title: "Contact us",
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
];

export const docObj = {
  1: [
    {
      imagePath: Nachiket,
      name: "Dr. Nachiket Mor",
      designation: "PhD in Economics",
      experience: 6,
      position: "Independent Director",
      bio: "Dr. Nachiket Mor, a leader in health systems design and policy, has been appointed as an Independent Director on the board of Sukoon Healthcare, an inpatient and outpatient psychiatric facility. He recently supported the Government of Meghalaya as a member of its Mental Health Policy drafting sub-committee and currently serves as a Commissioner on the Lancet Citizens Commission on Reimagining India's Health System. Previously, Dr. Mor held the position of India Country Director for the Bill & Melinda Gates Foundation and was a member of the Planning Commission's High-Level Expert Group on Universal Healthcare. He is also known for his contributions to the financial inclusion movement in India during his tenure on the Board of Directors of the Reserve Bank of India (RBI).",
    },
    {
      imagePath: Mathew,
      name: "Dr. Mathew Varghese ",
      designation: "MD Psychiatry",
      experience: 9,
      position: "Clinical Advisory board Member",
      bio: "Dr. Mathew Varghese, a distinguished psychiatrist, brings over 35 years of expertise to our Clinical Board. With a significant tenure at NIMHANS and key roles in geriatric psychiatry services, he has made notable contributions to the field. Dr. Varghese's extensive research, collaborations with national and international organizations, and advisory board positions demonstrate his commitment to advancing mental healthcare. He has authored more than 150 publications in journals, monographs, and books on various cross-cultural aspects of mental health in developing countries.",
    },
    // {
    //   imagePath: Alok,
    //   name: "Dr. Alok Sarin",
    //   designation: "MD Psychiatry",
    //   experience: 9,
    //   position: "Clinical Advisory board Member ",
    //   bio: "Dr. Alok Sarin is a highly respected clinical psychiatrist in New Delhi with over 30 years of active clinical practice. He is also a distinguished scholar and author with interests in medicine, psychiatry, ethics, and society. Dr. Sarin has demonstrated his commitment to bridging the gaps between practice, academia, and mental health activism, advocating for ethics and equity in practice, and working closely with various NGOs across the country. He has received numerous accolades for his contributions to mental health research, including a Senior Fellowship from the Nehru Memorial Museum and Library for his research on the mental health aspects of history. Dr. Sarin has also been a member of the Task Force responsible for drafting the National Mental Health Policy and has contributed to drafting mental health policies for several states in India.",
    // },
  ],
  2: [
    {
      imagePath: Talveen,
      name: "Ms.Talveen Kaur Sidhu ",
      designation: "M.A. Applied Psychology",
      experience: 6,
      position: "Counselling psychologist ",
      bio: "Talveen Kaur Sidhu is a counselling psychologist with a deep interest in destigmatizing mental health and promoting the importance of treating the mind with equal attention as the body. She has excellent communication skills, a strong sense of empathy, and is proficient in designing effective interventions to help individuals overcome their challenges. Talveen is committed to helping her clients achieve optimal mental well-being and lead fulfilling lives.",
    },
    {
      imagePath: Akshita,
      name: "Ms. Akshita Shukla",
      designation: "M.Phil Clinical Psychology",
      experience: 6,
      position: "Clinical Psychologist",
      bio: "Akshita Shukla is a licensed clinical psychologist recognized by Rehabilitation Council of India (RCI) with more than 6 years of clinical practice.  She completed her M.Phil in Clinical Psychology and has a strong passion for understanding people's psyche, emotions, and behavior. She collaborates with her clients to create tailor-made treatment plans using recognized and accepted psychotherapies, relaxation therapy, and training for cognitive, behavioral, and emotional changes. Her goal is to help individuals improve their overall well-being, increase self-understanding, and create paths to the lives they want.",
    },
    {
      imagePath: Aradhya,
      name: "Ms. Aradhya Awasthi",
      designation: "M.Phil Clinical Psychology",
      experience: 9,
      position: "Clinical Psychologist",
      bio: "Aradhya Awasthi is a licensed clinical psychologist registered with the Rehabilitation Council of India with two years of clinical experience.  She has specialized training in psychological assessments and psychotherapy and strongly emphasizes the importance of a therapeutic alliance between herself and her clients. Aradhya utilizes an eclectic approach in her practice and has particular interests in neurosis, neurodevelopmental, and de-addiction. She is dedicated to breaking existing stigmas surrounding mental health and creating awareness to promote a better quality of life for individuals.",
    },
    {
      imagePath: Jyoti,
      name: "Ms. Jyoti Singh",
      designation: "M.Phil in Clinical Psychology",
      experience: 6,
      position: "Clinical Psychologist",
      bio: "Ms. Jyoti Singh is a lead clinical psychologist at Sukoon health having MPhil in clinical psychology from IHBAS hospital Delhi, and post graduation from Delhi university, North campus. She has 10 years of experience and have worked extensively with clients with anxiety and stress related disorders, depression, substance dependence, family and marital issues. She have been trained in various therapies such as cognitive behaviour therapy (CBT) dialectical behaviour therapy ( DBT) motivational enhancement therapy (MET) couples therapy. She follows an eclectic approach in her practice.",
    },
    {
      imagePath: Neha,
      name: "Ms. Neha Rao ",
      designation: "M.Phil Clinical Psychology",
      experience: 9,
      position: "Clinical Psychologist",
      bio: "Neha Rao is a licensed clinical psychologist registered with the Rehabilitation Council of India, with more than 4 years of experience in various settings including outpatient clinic, de-addiction center, school, inpatient psychiatric facilities, and non-profit organizations. Her expertise includes therapeutic interventions, psychometric assessments, and community mental health. Neha's approach is trauma-informed, which involves developing mutual goals for therapy and providing a holistic evaluation of the treatment process. She has specialized training in Cognitive Behavioral Therapy for depression and is internationally certified in Solution Focused Brief Therapy. Neha has experience working with adolescents, adults, and couples, using a range of eclectic approaches and techniques to provide each client with an individualized experience",
    },
    {
      imagePath: Sakshi,
      name: "Ms. Sakshi Gupta",
      designation: "M.Phil Clinical Psychology",
      experience: 6,
      position: "Clinical Psychologist",
      bio: "Sakshi Gupta is a licensed Clinical Psychologist registered with the Rehabilitation Council of India with two years of clinical experience. She has experience working with patients from a variety of diagnoses ranging from neurosis to psychosis. Sakshi strongly believes in the efficacy of therapeutic approaches such as cognitive-behavioral therapy, dialectical behavior therapy, and schema therapy in promoting stable mental health. She is passionate about research and strives to contribute to the field of mental health by exploring the efficacy of different therapeutic techniques.",
    },
    {
      imagePath: Saumya_Dobhal,
      name: "Saumya Dobhal ",
      designation: "M.Phil Clinical Psychology",
      experience: 9,
      position: "Clinical Psychologist",
      bio: "Saumya Dobhal is a skilled clinical psychologist with two years of experience, adept at providing psychological assessments and a range of therapeutic interventions for both adults and children. Her expertise lies in addressing the mental health concerns of individuals dealing with mood disorders, personality disorders, substance addiction, and more. Additionally, Saumya has a specialized focus on working with cancer patients and their caregivers, offering tailored support to meet their unique needs. She follows an eclectic approach, customizing her interventions to suit each client's specific circumstances and requirements.",
    },
  ],
  3: [
    {
      imagePath: Niharika,
      name: "Niharika Sharma",
      designation: "M.A.l Psychology",
      experience: 6,
      position: "Counselling psychologist ",
      bio: "Ms. Niharika Sharma is a counselling psychologist and UNESCO-CID expressive arts-based therapist. She holds a Masters in Psychology from Banaras Hindu University and has completed a year of training under the National Council of Educational Research and Training. In addition, she has also obtained an international certification in Solution-Focused Brief Therapy, which she skilfully integrates into her practice. With a profound passion for helping others, she utilizes her expertise to facilitate the clients’ transformative journey towards healing and self-discovery. Creating a safe and supportive environment, she encourages clients to explore their emotions and foster personal growth through creative modalities.",
    },
    {
      imagePath: Ramya,
      name: "Ms. Ramya RS ",
      designation: "M.A. Clinical Psychology",
      experience: 9,
      position: "Counselling psychologist ",
      bio: "Ramya RS is a consultant counselling psychologist who adopts an eclectic approach, incorporating various psychotherapies, to help individuals. She creates a safe and supportive environment for her clients where they can share their stories, gain insights into how their experiences have impacted them, and work towards creating a new, more fulfilling reality. Ramya is dedicated to helping her clients navigate their personal challenges and achieve their goals.",
    },
  ],
  4: [
    {
      imagePath: Somnath,
      name: "Dr. Somnath Sengupta",
      designation: "MD - Psychological Medicine, MBBS Psychiatrist",
      experience: 6,
      position: "Clinical Regional Head ",
      bio: "Dr. Sengupta has an extensive background in mental healthcare for over 35 years. He served as an Assistant Professor and Associate Professor at Kasturba Medical College and Hospital in Manipal, Karnataka, before joining the Institute of Human Behaviour and Allied Sciences (IHBAS) in Delhi as an Associate Professor and later as a Professor.      Dr. Sengupta has also worked as a Senior Consultant in Adult Psychiatry for 14 years at the Institute of Mental Health, Ministry of Health, in Singapore. He has also worked in India, providing his expertise to Medanta and Yashoda Hospital.",
    },
  ],

  6: [
    {
      imagePath: Anjali,
      name: "Ms. Anjali Rawat",
      designation: "M.Sc Nursing",
      experience: 6,
      position: "HOD Nursing Dept",
      bio: "Anjali is a highly skilled healthcare professional with a strong background in nursing and healthcare administration. She holds a Master's degree in Nursing and has over 13 years of experience in roles such as Assistant Nursing Superintendent and Manager Hospital Operations. Anjali's dedication to patient care and her ability to lead and manage teams have been instrumental in successfully establishing Covid care and cancer care facilities. She actively contributes to professional associations, advancing nursing and healthcare practices.",
    },
  ],
  7: [
    {
      imagePath: Priyanka,
      name: "Niharika Sharma",
      designation: "M.A.l Psychology",
      experience: 6,
      position: "Counselling psychologist ",
      bio: "Ms. Niharika Sharma is a counselling psychologist and UNESCO-CID expressive arts-based therapist. She holds a Masters in Psychology from Banaras Hindu University and has completed a year of training under the National Council of Educational Research and Training. In addition, she has also obtained an international certification in Solution-Focused Brief Therapy, which she skilfully integrates into her practice. With a profound passion for helping others, she utilizes her expertise to facilitate the clients’ transformative journey towards healing and self-discovery. Creating a safe and supportive environment, she encourages clients to explore their emotions and foster personal growth through creative modalities.",
    },
  ],
  8: [
    {
      imagePath: Shradha,
      name: "Dr. Shradha  Shejekar",
      designation: "MBBS, MD Psychiatry ",
      experience: 6,
      position: "Consultant Psychiatrist",
      bio: `DR. SHRADHA SHEJEKAR earned her MBBS in the year 2013 from the Government College - Belgaum Institute of Medical Sciences, Karnataka. After a year's stint as a post graduate student in Anesthesia from Karnataka Institute of Medical Sciences, Hubli, Dr. Shejekar went on to pursue her full-time MD (2016-2019) in Psychiatry from Goa Medical College and was the Topper of the batch.
      During her residency, Dr. Shejekar has managed tertiary inpatient and outpatient care with an average patient load of 300 OPDs per day.
      Post her Senior Residency, Dr. Shejekar moved to Bangalore and worked as Consultant Psychiatrist at reputed multispeciality hospitals and Dementia care centres across Bangalore. She is currently practising at Sukoon Health, Delhi as a Consultant Psychiatrist. 
      She has keen interest in Geriatric Psychiatry, Pregnancy related mental health issues amongst the plethora of psychiatric issues. She is also certified in Child and Postpartum Care (USA) and Infant feeding(GOI). 
      Dr. Shejekar is also a renowned speaker and conducts webinars for corporates.
      Dr. Shejekar has also written various articles in reputed newspapers and magazines like Pinkvilla, Times of India, Hindustan Times, Mother and Baby Magazine-India's No.1 pregnancy, baby and toddler magazine to name a few. She has been a part of several radio and TV interviews as well. 
      She is a member of the Karnataka and Indian Psychiatric Society and has publications in leading journals to her credit.
      `,
    },
    {
      imagePath: Krishna,
      name: "Dr. V. S Krishna Teja ",
      designation: "MBBS , DPM , DNB",
      experience: 9,
      position: "Consultant Psychiatrist",
      bio: "As a licensed psychiatrist with more than 5 years of clinical experience working in various government mental health institutions, he specializes in the treatment of mental health disorders. His biopsychosocial approach is compassionate and personalized, consisting of evidence-based techniques, that recognizes the influence of numerous biological, psychological, and social factors on the risk of mental disorders among individuals. His primary objective is to improve the overall mental health and well-being of individuals, as well as address specific issues. He has a special interest in substance use disorders, behavioral addictions, old age mental health, and neuropsychiatry. Furthermore, he holds a certification in the management of substance and behavioral addiction from NIMHANS.      ",
    },
    {
      imagePath: Zeeshan,
      name: "Dr. Zeeshan Mujawar",
      designation: "MD in Psychiatry",
      experience: 9,
      position: "Consultant Psychiatrist",
      bio: `Dr. Zeeshan Mujawar is a distinguished psychiatrist with an impressive academic background and a remarkable 8 years of experience in the field. He graduated with an MBBS from the Government Medical College, Nagpur, and pursued an MD in Psychiatry, achieving excellence with a Gold Medal. Further enriching his experience, he completed a Senior Residency at the Institute of Human Behaviour and Allied Sciences, Delhi. 

      His specialization lies in two distinct areas: Substance Use Disorders and Geriatric Psychiatry. His deep understanding allows him to manage a broad spectrum of conditions effectively, incorporating tailored strategies and comprehensive care for his patients. With a patient-oriented approach, Dr. Mujawar is committed to delivering exceptional psychiatric care and treatment.
      `,
    },
    {
      imagePath: Navya,
      name: "Dr. Navya Saluja",
      designation: "DPM, MD (Psychiatry)",
      experience: 9,
      position: "Consultant Psychiatrist and Medical Officer In-Charge",
      bio: `Dr. Navya Saluja completed her DPM from Pt. B.D. Sharma Institute of Medical Sciences in Rohtak, followed by MD Psychiatry from Assam Medical College and Hospital in Dibrugarh.

      Dr. Saluja has 8 years of experience in working with patients with a range of mental health issues including neurotic disorders, psychotic disorders, personality disorders, substance use disorders, and adolescents. Her goal is to reduce stigma around mental illness by spreading knowledge and providing mental health services to all in need.
      
      Dr. Saluja is fluent in English, Hindi, Punjabi, and Assamese and has excellent communication skills. She is a compassionate and dedicated professional who is committed to providing care and support to individuals struggling with mental health issues.
      `,
    },
    {
      imagePath: Piyush,
      name: "Dr. Piyush Verma",
      designation: "MD in Psychiatry",
      experience: 9,
      position: "Consultant Psychiatrist",
      bio: "Dr. Piyush Verma is a skilled psychiatrist with a particular interest in child psychiatry. He earned his MD in Psychiatry from the well-known Pt. B.D. Sharma Institute of Medical Sciences in India. In his 11 years of extensive practice, Dr. Verma has helped many children and adolescents overcome mental health issues and live fulfilling lives. He is dedicated to his profession, attending numerous international conferences and publishing extensively. Dr. Verma is fluent in English, Hindi, and Punjabi, making it easier for him to communicate effectively with a diverse range of patients. He is known for his ability to explain complex concepts in simple terms, helping patients understand their conditions and treatment options.",
    },
    {
      imagePath: Rupika,
      name: "Dr. Rupika Dhurjati ",
      designation: "MBBS , DPM , DNB",
      experience: 9,
      position: "Consultant Psychiatrist",
      bio: `Dr. Rupika Dhurjati is a medical professional with more than 6 years experience in the field of psychiatry. She completed her Bachelor of Surgery-MBBS from Lady Hardinge Medical College, followed by DPM from the Central Institute of Psychiatry, Ranchi, and DNB Psychiatry from the Hospital for Mental Health, Vadodara. She also completed an advanced certificate course in addictive disorders from NIMHANS, specializing in drug and behavioral addictions.

      Dr. Dhurjati has previously worked at Hospital for Mental Health, Vadodara, and Central Institute of Psychiatry Ranchi. Her expertise lies in child and adolescent mental health, women’s mental health, substance and behavioral addiction, and psychosocial rehabilitation.
      
      Dr. Dhurjati is committed to providing compassionate behavioral care and aims to make conversations about mental health more comforting and approachable at Sukoon Health.
      `,
    },
  ],
  9: [
    {
      imagePath: Neeru,
      name: "Niharika Sharma",
      designation: "M.A.l Psychology",
      experience: 6,
      position: "Counselling psychologist",
      bio: "Ms. Niharika Sharma is a counselling psychologist and UNESCO-CID expressive arts-based therapist. She holds a Masters in Psychology from Banaras Hindu University and has completed a year of training under the National Council of Educational Research and Training. In addition, she has also obtained an international certification in Solution-Focused Brief Therapy, which she skilfully integrates into her practice. With a profound passion for helping others, she utilizes her expertise to facilitate the clients’ transformative journey towards healing and self-discovery. Creating a safe and supportive environment, she encourages clients to explore their emotions and foster personal growth through creative modalities.",
    },
  ],
};

export const MeraSukoonDataArray = [
  {
    src: TwentyFourSeven,
    alt: "atSukoon",
    text: `24x7 Emergency<br/>Services`,
    onClickModal: false,
  },
  {
    src: Complaint,
    alt: "atSukoon",
    text: "Retrievals by team of<br/>trained professionals",
    onClickModal: false,
  },
  {
    src: TrainedProfessional,
    alt: "atSukoon",
    text: "Led by Consultant<br/>Psychiatrist 24x7 ",
    onClickModal: false,
  },
  {
    src: ClinicalProtocol,
    alt: "atSukoon",
    text: "Clinically & legally<br/>vetted protocol",
    onClickModal: false,
  },
  {
    src: Emergency,
    alt: "atSukoon",
    text: "Compliant with<br/>Mental Healthcare Act, 2017",
    onClickModal: false,
  },
  {
    src: Walkin,
    alt: "atSukoon",
    text: "Walk-in<br/>emergencies",
    onClickModal: false,
  },
];
export const SitemapData = [
  {
    heading: "Home",
    imageUrl: HomeIcon,
    links: [],
    redirectUrl: "/",
    noMargin: true,
  },
  {
    heading: "Location",
    links: [
      { name: "Gurgaon", redirectUrl: "/psychiatric-hospital-in-gurgaon/" },
      { name: "Chhatarpur", redirectUrl: "/rehabilitation-centre-in-delhi" },
      { name: "Bengaluru", redirectUrl: "/psychiatrist-bengaluru" },
    ],
  },
  {
    heading: "Our Services",
    links: [
      {
        name: "Acute Psychiatry",
        redirectUrl: "/psychiatric-services/acute-psychiatry-care",
      },
      {
        name: "Intensive Care Unit",
        redirectUrl: "/psychiatric-services/psychiatric-intensive-care-unit",
      },
      {
        name: "Sukoon At Home",
        redirectUrl: "/psychiatric-services/sukoon-at-home-care-clients",
      },
      {
        name: "Geriatric Psychiatry",
        redirectUrl: "/psychiatric-services/geriatric-psychiatry",
      },
      {
        name: "Women Focused Care",
        redirectUrl: "/psychiatric-services/women-focused-care",
      },
      {
        name: "Child Psychiatry",
        redirectUrl:
          "/psychiatric-services/children-teens-mental-health-services",
      },
      {
        name: "Alcohol Deaddiction",
        redirectUrl: "/rehabilitation-services/alcohol-deaddiction",
      },
      {
        name: "Drug Deaddiction",
        redirectUrl: "/rehabilitation-services/drug-deaddiction",
      },
      {
        name: "Habit Deaddiction",
        redirectUrl: "/rehabilitation-services/habit-deaddiction",
      },
      {
        name: "Clinical Psychology",
        redirectUrl:
          "/mental-health-consultation/clinical-psychologists-in-india",
      },
      {
        name: "Counselling Psychology",
        redirectUrl:
          "/mental-health-consultation/mental-health-counselling-services",
      },
      {
        name: "Art-Based Therapy",
        redirectUrl:
          "/mental-health-consultation/art-therapy-for-mental-health",
      },
      {
        name: "rTMS Treatments",
        redirectUrl:
          "/mental-health-consultation/rtms-treatment-for-mental-health",
      },
      {
        name: "Remediation",
        redirectUrl:
          "/mental-health-consultation/cognitive-remediation-therapy",
      },
      {
        name: "Psychoanalytical Therapy",
        redirectUrl:
          "/mental-health-consultation/psychoanalytic-therapist-for-mental-health",
      },
      {
        name: "Occupational Therapy",
        redirectUrl:
          "/mental-health-consultation/occupational-therapy-treatment",
      },
      {
        name: "Psychiatry Treatment",
        redirectUrl:
          "/mental-health-consultation/psychiatric-treatment-in-India",
      },
      {
        name: "Psycho - Oncology",
        redirectUrl: "/mental-health-consultation/psycho-onocology-for-cancer",
      },
      {
        name: "Psychometric Testing",
        redirectUrl:
          "/mental-health-consultation/psychometric-testing-for-mental-health",
      },
      {
        name: "International Patients",
        redirectUrl: "/international-patient-services",
      },
    ],
  },
  {
    heading: "Resources & Information",
    links: [
      { name: "Experts", redirectUrl: "/our-doctors" },
      { name: "About Us", redirectUrl: "/about-us" },
      { name: "Media", redirectUrl: "/media" },
      { name: "Blog", redirectUrl: "/blog" },
      { name: "FAQs", redirectUrl: "/faqs" },
      { name: "Contact Us", redirectUrl: "/get-in-touch" },
      { name: "Privacy Policy", redirectUrl: "/privacy-policy" },
      { name: "Terms & Conditions", redirectUrl: "/terms-and-condition" },
    ],
  },
];
export const reportsData = [
  {
    id: "01",
    file: BioMedicalWasteFirst,
    fileName: "Bio Medical Waste Report",
    fromDate: "01/01/2024",
    toDate: "31/12/2024",
    location: "Gurgaon",
  },
  // {
  //   id: "02",
  //   file: SamplePdfFirst,
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "22/02/2024",
  //   toDate: "25/03/2024",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "03",
  //   file: SamplePdfSecond,
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "05/04/2024",
  //   toDate: "08/05/2024",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "04",
  //   file: SamplePdfSecond,
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "10/06/2024",
  //   toDate: "12/07/2024",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "05",
  //   file: SamplePdfFirst,
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "18/08/2024",
  //   toDate: "20/09/2024",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "06",
  //   file: SamplePdfFirst,
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "22/10/2024",
  //   toDate: "25/11/2024",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "07",
  //   file: SamplePdfSecond,
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "02/12/2024",
  //   toDate: "05/01/2025",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "08",
  //   file: SamplePdfSecond,
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "10/02/2025",
  //   toDate: "15/03/2025",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "09",
  //   file: SamplePdfFirst,
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "20/04/2025",
  //   toDate: "25/05/2025",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "10",
  //   file: SamplePdfFirst,
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "30/06/2025",
  //   toDate: "05/07/2025",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "11",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "12/08/2025",
  //   toDate: "15/09/2025",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "12",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "22/10/2025",
  //   toDate: "25/11/2025",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "13",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "02/12/2025",
  //   toDate: "05/01/2026",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "14",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "10/02/2026",
  //   toDate: "15/03/2026",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "15",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "20/04/2026",
  //   toDate: "25/05/2026",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "16",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "30/06/2026",
  //   toDate: "05/07/2026",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "17",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "12/08/2026",
  //   toDate: "15/09/2026",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "18",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "22/10/2026",
  //   toDate: "25/11/2026",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "19",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "02/12/2026",
  //   toDate: "05/01/2027",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "20",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "10/02/2027",
  //   toDate: "15/03/2027",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "21",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "12/08/2025",
  //   toDate: "15/09/2025",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "22",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "22/10/2025",
  //   toDate: "25/11/2025",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "23",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "02/12/2025",
  //   toDate: "05/01/2026",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "24",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "10/02/2026",
  //   toDate: "15/03/2026",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "25",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "20/04/2026",
  //   toDate: "25/05/2026",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "26",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "30/06/2026",
  //   toDate: "05/07/2026",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "27",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "12/08/2026",
  //   toDate: "15/09/2026",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "28",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "22/10/2026",
  //   toDate: "25/11/2026",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "29",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "02/12/2026",
  //   toDate: "05/01/2027",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "30",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "10/02/2027",
  //   toDate: "15/03/2027",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "31",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "12/08/2025",
  //   toDate: "15/09/2025",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "32",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "22/10/2025",
  //   toDate: "25/11/2025",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "33",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "02/12/2025",
  //   toDate: "05/01/2026",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "34",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "10/02/2026",
  //   toDate: "15/03/2026",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "35",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "20/04/2026",
  //   toDate: "25/05/2026",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "36",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "30/06/2026",
  //   toDate: "05/07/2026",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "37",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "12/08/2026",
  //   toDate: "15/09/2026",
  //   location: "Gurgaon",
  // },
  // {
  //   id: "38",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "22/10/2026",
  //   toDate: "25/11/2026",
  //   location: "Bengaluru",
  // },
  // {
  //   id: "39",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "02/12/2026",
  //   toDate: "05/01/2027",
  //   location: "Chhatarpur",
  // },
  // {
  //   id: "40",
  //   file: "",
  //   fileName: "Annual Bio-Medical Waste Report 2023",
  //   fromDate: "10/02/2027",
  //   toDate: "15/03/2027",
  //   location: "Gurgaon",
  // },
];

// Disorder Pages - Alcohol Addiction
export const alcoholDeaddictionSymptoms = [
  {
    title: "Loss of Control over Consumption",
    description:
      " Individuals with alcohol dependence may set limits on how much they intend to consume, but find themselves unable to stop once they start.",
    image: Loss,
  },
  {
    title: " Craving for Alcohol",
    description:
      "A person may find themselves constantly thinking about alcoholic drinks, eventually giving in to the urge to consume alcohol, even without planning to.",
    image: Craving,
  },
  {
    title: "Withdrawal Symptoms",
    description:
      "When individuals attempt to quit alcohol, they experience physical discomfort (tremors and nausea) and psychological distress (anxiety or irritability).",
    image: Withdrawl,
  },
  {
    title: "Neglecting Responsibilities",
    description:
      "Alcohol dependence can lead to neglect of responsibilities, along with social withdrawal in an attempt to hide binge drinking.",
    image: Neglecting,
  },
  {
    title: "Increasing Alcohol Tolerance",
    description:
      "Prolonged alcohol usage can lead an individual to consume larger amounts to achieve the same effects.",
    image: Increasing,
  },
];

export const alcoholRoutineData = [
  {
    title: "Stage 1:  Precontemplation",
    subtitle: "“I’m fine. I don’t need help.” ",
    lineImage: UpLine,
    cusWidth: "27.5%",
    description:
      "We begin with awareness. Psycho-education and family intervention in alcohol addiction recovery help open the door to reflection.",
  },
  {
    title: "Stage 2: Contemplation ",
    subtitle: "“Something’s not right. Maybe I do need help.”",
    lineImage: DownLine,
    cusWidth: "27.5%",
    description:
      "We offer a safe, non-judgmental space to build insight and explore the possibility of change.",
  },
  {
    title: "Stage 3: Preparation",
    subtitle: "“I want to stop. What do I do next?” ",
    lineImage: UpLine,
    cusWidth: "27.5%",
    description:
      "Once you feel ready, our team creates a personalised alcohol addiction treatment plan - bringing clarity before admission. ",
  },
  {
    title: "Stage 4: Action",
    subtitle: "“I’m trying to change. It’s hard, but I’m doing it.” ",
    lineImage: DownLine,
    cusWidth: "27.5%",
    description:
      "Recovery starts with structure. Our D2R+ model follows 4 phases to track and support your growth.",
  },
  {
    title: "Stage 4: Action",
    subtitle: "“I’m trying to change. It’s hard, but I’m doing it.” ",
    lineImage: DownLine,
    cusWidth: "27.5%",
    description:
      "Recovery starts with structure. Our D2R+ model follows 4 phases to track and support your growth.",
  },
  {
    title: "Stage 5: Maintenance ",
    subtitle: "“I want to stay clean and rebuild my life.”",
    lineImage: UpLine,
    cusWidth: "27.5%",
    description:
      "Our Aftercare, Community connection and Relapse prevention plans help sustain long-term alcohol addiction recovery. ",
  },
  {
    title: "Stage 6: Relapse ",
    subtitle: "“I messed up… again.” ",
    lineImage: DownLine,
    cusWidth: "27.5%",
    description:
      "Relapse is a possible reality. But it’s not the end. Together with you, we begin again. ",
  },
];

export const AlcoholD2RTop = [
  {
    sl_no: 1,
    title: "Detox (Acute Phase)",
    description:
      "Safely manages alcohol withdrawal symptoms under expert medical supervision.",
    list: [
      "24/7 medical care",
      "Vitals & mental health monitoring",
      "Supportive counselling & bio-psycho-social assessments",
    ],
  },
  {
    sl_no: 2,
    title: "Stabilisation (Post-Detox Phase)",
    description: "Restore physical and emotional balance post-detox.",
    list: [
      "Nutritional & physical rehabilitation",
      "Psychoeducation about addiction and triggers",
      "Personalised relapse prevention planning for alcohol addiction",
    ],
  },
];

export const AlcoholD2RBottom = [
  {
    sl_no: 3,
    title: "Embedding (Therapeutic Phase) ",
    description: "Build sustainable habits & emotional coping mechanisms.",
    list: [
      "Individual & group therapy",
      "Family counselling",
      "Behavioural modification for high-risk situations",
    ],
  },
  {
    sl_no: 4,
    title: "Relapse-Free (Maintenance Phase)",
    description: "Maintain long-term recovery and reintegrate into daily life.",
    list: [
      "Long-term follow-up & booster sessions",
      "Peer support groups & mentorship programs",
      "Tailored sessions for community reintegration",
    ],
  },
];

export const AlcoholTestmonialsArray = [
  {
    headLetter: "A",
    title: "Aniroop Singh",
    content:
      "“I had been struggling with alcohol addiction for years, and it was affecting every part of my life. At Sukoon, I finally found a safe space where I wasn’t judged or labelled. The doctors understood my challenges and helped me heal in a progressive, supportive way. For the first time, I felt like more than just a ‘case’, I felt human again.”",
  },
  {
    headLetter: "N",
    title: "Naresh Bansal",
    content:
      "“My drinking had started to control me, and it was breaking my family apart. Sukoon Health gave me the right environment, guidance, and care to take back control of my life. Their doctors, therapists, and support staff were not only professional but also deeply kind. Thanks to them, I’m now on a healthier path and rebuilding my relationships.”",
  },
  {
    headLetter: "N",
    title: "Nimisha Bohra",
    content:
      "“My brother’s alcohol dependence had taken a toll on his health and our family’s peace. Choosing Sukoon was the best decision we made. The staff cared for him with patience and kindness, guiding him through detox, therapy, and recovery. Today, he is sober, healthier, and more hopeful than ever. We will always be grateful to the Sukoon team.”",
  },
];
// Disorder Pages - Drug Addiction
export const drugDeaddictionSymptoms = [
  {
    title: "Alterations in Behaviour",
    description:
      "Unexplained changes in behaviour marked by intense secrecy, sudden mood swings, irritability, and aggression can be warning signs of drug addiction.",
    image: Loss,
  },
  {
    title: "Social Seclusion",
    description:
      "Isolating from loved ones and the social gatherings that were once cherished.",
    image: Craving,
  },
  {
    title: "Falling Behind at Work or School",
    description:
      "Noticing a drop in performance, being frequently absent or lacking focus and responsibility.",
    image: Withdrawl,
  },
  {
    title: "Physical Alterations",
    description:
      "Observing changes in physical appearance, such as bloodshot eyes, sudden weight fluctuations, or poor personal grooming.",
    image: Neglecting,
  },
  {
    title: "Financial Challenges",
    description:
      "Unexplained financial problems like frequent borrowing, theft, or selling possessions to fund substance use.",
    image: Increasing,
  },
];

export const drugRoutineData = [
  {
    title: "Stage 1:  Precontemplation",
    subtitle: "“I’m fine. I don’t need help.” ",
    lineImage: UpLine,
    cusWidth: "27.5%",
    description:
      "We begin with awareness. Psychoeducation and family nudges in drug addiction treatments help open the door to reflection.",
  },
  {
    title: "Stage 2: Contemplation",
    subtitle: "“Something’s not right. Maybe I do need help.”",
    lineImage: DownLine,
    cusWidth: "27.5%",
    description:
      "We offer a safe, non-judgmental space to build insight and explore the possibility of change.",
  },
  {
    title: "Stage 3: Preparation",
    subtitle: "“I want to stop. What do I do next?” ",
    lineImage: UpLine,
    cusWidth: "27.5%",
    description:
      "Once you feel ready, our team creates a personalised drug addiction treatment plan - bringing clarity before admission.",
  },
  {
    title: "Stage 4: Action",
    subtitle: "“I’m trying to change. It’s hard, but I’m doing it.” ",
    lineImage: DownLine,
    cusWidth: "27.5%",
    description:
      "Recovery starts with structure. Our D2R+ model follows 4 phases to track and support your growth.",
  },
  {
    title: "Stage 4: Action",
    subtitle: "“I’m trying to change. It’s hard, but I’m doing it.” ",
    lineImage: DownLine,
    cusWidth: "27.5%",
    description:
      "Recovery starts with structure. Our D2R+ model follows 4 phases to track and support your growth.",
  },
  {
    title: "Stage 5: Maintenance ",
    subtitle: "“I want to stay clean and rebuild my life.”",
    lineImage: UpLine,
    cusWidth: "27.5%",
    description:
      "Our aftercare, community connection and relapse Prevention plans help sustain long-term recovery for drug addiction.",
  },
  {
    title: "Stage 6: Relapse ",
    subtitle: "“I messed up… again.” ",
    lineImage: DownLine,
    cusWidth: "27.5%",
    description:
      "Relapse is a possible reality. But it’s not the end. Together with you, we begin again.",
  },
];

export const DrugD2RTop = [
  {
    sl_no: 1,
    title: "Detox (Acute Phase)",
    description:
      "Safely manages drug withdrawal symptoms under expert medical supervision. ",
    list: [
      "24/7 medical care",
      "Vitals & mental health monitoring",
      "Supportive counselling & bio-psycho-social assessments",
    ],
  },
  {
    sl_no: 2,
    title: "Stabilisation (Post-Detox Phase)",
    description: "Restore physical and emotional balance post-detox.",
    list: [
      "Nutritional & physical rehabilitation",
      "Psychoeducation about addiction and triggers",
      "Personalised relapse prevention planning",
    ],
  },
];

export const DrugD2RBottom = [
  {
    sl_no: 3,
    title: "Embedding (Therapeutic Phase) ",
    description: "Build sustainable habits & emotional coping mechanisms.",
    list: [
      "Individual & group therapy",
      "Family counselling",
      "Behavioural modification for high-risk situations in drug addiction cases",
    ],
  },
  {
    sl_no: 4,
    title: "Relapse-Free (Maintenance Phase)",
    description: "Maintain long-term recovery and reintegrate into daily life.",
    list: [
      "Long-term follow-up & booster sessions",
      "Peer support groups & mentorship programs",
      "Tailored sessions for community reintegration",
    ],
  },
];

export const DrugTestmonialsArray = [
  {
    headLetter: "R",
    title: "Rahul Mehta",
    content:
      "“I had been battling drug addiction for years, and it felt like I had lost control of my life. At this hospital, I found progressive and supportive people where my treatment was done without any shame. My doctor and therapists understood me with no judgement, and I never once felt like just another patient.”",
  },
  {
    headLetter: "V",
    title: "V. Sharma",
    content:
      "“One of the best places for addiction treatment. You talk to multiple people - doctors and therapists. They give you a plan that is completely for you. Medication and food is given on time. The support staff was really kind. Because of them I felt getting better was possible.”",
  },
  {
    headLetter: "P",
    title: "Priya Nair",
    content:
      "“When I took my brother to Sukoon, he got treated for drug addiction. And I have to say they impressed us. The doctors were kind, and the nursing staff was sweet and professional. Family therapy really helped us the most. He’s doing better and we’re just really happy the treatment worked.”",
  },
];
// Disorder Pages - Schizophrenia
export const SchizophreniaSymptoms = [
  {
    title:
      "Positive Symptoms (added experiences, not typical in healthy individuals)",
    descriptionList: [
      "Hallucinations: Hearing voices, seeing things, or feeling sensations that aren’t real",
      "Delusions: Strong beliefs not based in reality (e.g., being watched, controlled)",
      "Disorganised Speech: Difficulty organising thoughts, leading to speech that is hard to follow.",
    ],
  },
  {
    title: "Negative Symptoms (loss of normal functioning)",
    descriptionList: [
      "Social withdrawal and isolating from family, friends or daily interactions",
      "Reduced motivation to engage in daily tasks",
      "Difficulty in expressing feelings or emotional flatness",
    ],
  },
  {
    title: "Cognitive Symptoms (thinking and processing difficulties)",
    descriptionList: [
      "Poor concentration and focus",
      "Memory problems",
      "Slowed thinking and decision-making",
    ],
  },
];

export const SchizophreniaA2RTop = [
  {
    sl_no: 1,
    title: "Stage 1 - Acute Phase",
    description: "Addressing the immediate crisis",
    list: [
      "Expert diagnosis & medication management of symptoms.",
      "Ensuring resident safety and intensive support.",
      "Sets the foundation for the next phases of treatment. ",
    ],
  },
  {
    sl_no: 2,
    title: "Stage 2 - Stabilise Phase",
    description: "Reducing symptoms and developing coping strategies",
    list: [
      "Structured rehabilitation and therapy",
      "Focus on self-awareness, emotional skills & interpersonal recovery ",
      "Developing effective coping mechanisms for Schizophrenia",
    ],
  },
];

export const SchizophreniaA2RBottom = [
  {
    sl_no: 3,
    title: "Stage 3 - Embed Phase",
    description: "Preparing for long-term stability",
    list: [
      "Focus on relapse-prevention and long-term well-being",
      "Build strong support systems—family, community, and aftercare",
      "Prepares for a successful community transition",
    ],
  },
];

export const SchizophreniaTestmonialsArray = [
  {
    headLetter: "I",
    title: "Ishita Nair",
    content:
      "“It's not something that everyone understands. Or how it impacts them or your entire life. For the longest time, I was living in guilt... how I could help my sister... if there was something I could have done to prevent it. The doctors here at Sukoon helped me get her symptoms better. She's stable now, even recognises me. Slowly we're getting there.”",
  },
  {
    headLetter: "K",
    title: "Karan Bedi",
    content:
      "“When my mother’s condition worsened, I felt like I was losing her piece by piece. The hardest part was watching her slip away and not knowing how to reach her. At Sukoon, the team helped us see that recovery is a journey, not an overnight change. Slowly, with the right care, she started recognising us again. For the first time in years, I feel hopeful that she’s coming back to us.”",
  },
  {
    headLetter: "A",
    title: "Amit Chauhan",
    content:
      "“When my father started hallucinating. I was helpless, I didn’t know how to talk to him or do something to help. Doctors at Sukoon helped him stabilise after admission. They started treating him and were so kind to him. They took a detailed history and involved me in every step. I could see him slowly getting better. Now I can see glimpses of his old self. For the first time in months, my family feels hopeful.”",
  },
];
