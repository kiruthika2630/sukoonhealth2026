// eslint-disable-next-line no-unused-vars
import React from "react";
import { DefaultButton } from "../button";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  DoctorCardsWrapper,
  OurDoctorsSectionParagraphText,
  OurDoctorsSectionWrapper,
} from "./ourDoctorsStyle";
import TestimonialSection from "../testimoialSection";

import Alok from "../../images/doctors/Alok.jpg";
import Akshita from "../../images/doctors/Akshita.jpg";
import Aradhya from "../../images/doctors/aradhya.jpg";
import Mattew from "../../images/doctors/Mathew.jpg";
import Nachiket from "../../images/doctors/Nachiket.jpg";
import Navya from "../../images/doctors/Navya.jpg";
import Niharika from "../../images/doctors/Niharika.jpg";
import Neha from "../../images/doctors/Neha.jpg";
import Piyush from "../../images/doctors/Piyush.jpg";
import Ramya from "../../images/doctors/Ramya.jpg";
import Rupika from "../../images/doctors/Rupika.jpg";
import Krishna from "../../images/doctors/Krishna.jpg";
import Sakshi from "../../images/doctors/Sakshi.jpg";
import Saumya from "../../images/doctors/Saumya.png";
import Somnath from "../../images/doctors/Somnath.jpg";
import Talveen from "../../images/doctors/Talveen.jpg";
import Jyoti from "../../images/doctors/Jyoti.jpg";
import Shradha from "../../images/doctors/Dr.Shradha.jpg";
import Zeeshan from "../../images/doctors/Dr.Zeeshan.jpg";
import Neeru from "../../images/doctors/Neeru.jpg";
import Sabita from "../../images/doctors/sabita.jpg";
import SathishRamaiah from "../../images/doctors/Dr_Satish_Ramaiah.jpg";

import { Link } from "gatsby";
import Title from "../../newDesignComponents/title";

const allDoctorsdata = [
  {
    path: SathishRamaiah,
    experience: "23",
    name: " Dr. Sathish Ramaiah",
    title: "MBBS, MRCPsych, CCT, DHE(UK)",
    position: "Executive Director, Psychiatric Services",
    designation: "Executive Director, Psychiatric Services",
    bio: "Dr Satish Ramaiah is currently the Executive Director of Psychiatric Services and Centre Head for Bangalore Unit of Sukoon Healthcare. Dr Satish Ramaiah graduated from Bangalore Medical College and Research Institute. He then travelled to the UK, completed his MRCPsych post-graduation in psychiatry and specialist training in various subspecialties of psychiatry with advanced training / expertise in addiction disorders from University of Leeds and sleep disorders from University of Edinburgh. He has special interests in psychiatric disorders in physical illness and integrated psychotherapies. He has research publications in the field of addiction, learning disabilities and sleep disorders.",
  },
  {
    path: Somnath,
    experience: "40",
    name: " Dr. Somnath Sengupta",
    title: "MD - Psychological Medicine, MBBS Psychiatrist ",
    position: "Clinical Regional Head",
    designation: "Clinical Psychologist",
    bio: "Dr. Sengupta has an extensive background in mental healthcare for over 35 years. He served as an Assistant Professor and Associate Professor at Kasturba Medical College and Hospital in Manipal, Karnataka, before joining the Institute of Human Behaviour and Allied Sciences (IHBAS) in Delhi as an Associate Professor and later as a Professor. Dr. Sengupta has also worked as a Senior Consultant in Adult Psychiatry for 14 years at the Institute of Mental Health, Ministry of Health, in Singapore. He has also worked in India, providing his expertise to Medanta and Yashoda Hospital.",
  },
  {
    path: Navya,
    experience: "9",
    name: "Dr. Navya Saluja",
    title: "DPM, MD (Psychiatry)",
    position: "Consultant Psychiatrist and Medical Officer In-Charge",
    designation: "Clinical Psychologist",
    bio: "Dr. Navya Saluja completed her DPM from Pt. B.D. Sharma Institute of Medical Sciences in Rohtak, followed by MD Psychiatry from Assam Medical College and Hospital in Dibrugarh.   Dr. Saluja has 8 years of experience in working with patients with a range of mental health issues including neurotic disorders, psychotic disorders, personality disorders, substance use disorders, and adolescents. Her goal is to reduce stigma around mental illness by spreading knowledge and providing mental health services to all in need.  Dr. Saluja is fluent in English, Hindi, Punjabi, and Assamese and has excellent communication skills. She is a compassionate and dedicated professional who is committed to providing care and support to individuals struggling with mental health issues.",
  },
  {
    path: Piyush,
    experience: "11",
    name: "Dr. Piyush Verma",
    title: "MD in Psychiatry",
    position: "Consultant Psychiatrist",
    designation: "Clinical Psychologist",
    bio: "Dr. Piyush Verma is a skilled psychiatrist with a particular interest in child psychiatry. He earned his MD in Psychiatry from the well-known Pt. B.D. Sharma Institute of Medical Sciences in India. In his 11 years of extensive practice, Dr. Verma has helped many children and adolescents overcome mental health issues and live fulfilling lives. He is dedicated to his profession, attending numerous international conferences and publishing extensively. Dr. Verma is fluent in English, Hindi, and Punjabi, making it easier for him to communicate effectively with a diverse range of patients. He is known for his ability to explain complex concepts in simple terms, helping patients understand their conditions and treatment options.",
  },
  {
    path: Rupika,
    experience: "6",
    name: "Dr. Rupika Dhurjati ",
    title: "MBBS , DPM , DNB",
    position: "Consultant Psychiatrist",
    designation: "Clinical Psychologist",
    bio: "Dr. Rupika Dhurjati is a medical professional with more than 6 years experience in the field of psychiatry. She completed her Bachelor of Surgery-MBBS from Lady Hardinge Medical College, followed by DPM from the Central Institute of Psychiatry, Ranchi, and DNB Psychiatry from the Hospital for Mental Health, Vadodara. She also completed an advanced certificate course in addictive disorders from NIMHANS, specializing in drug and behavioral addictions. Dr. Dhurjati has previously worked at Hospital for Mental Health, Vadodara, and Central Institute of Psychiatry Ranchi. Her expertise lies in child and adolescent mental health, women’s mental health, substance and behavioral addiction, and psychosocial rehabilitation. Dr. Dhurjati is committed to providing compassionate behavioral care and aims to make conversations about mental health more comforting and approachable at Sukoon Health.",
  },
  // {
  //   path: Alok,
  //   experience: "30",
  //   name: "Dr. Alok Sarin ",
  //   title: "MD Psychiatry",
  //   position: "Clinical Advisory Board Member",
  //   bio: `Dr. Alok Sarin is a highly respected clinical Psychiatrist in New Delhi with over 30 years of active clinical practice. He is also a distinguished scholar and author with interests in medicine, psychiatry, ethics, and society. Dr. Sarin has demonstrated his commitment to bridging the gaps between practice, academia, and mental health activism, advocating for ethics and equity in practice, and working closely with various NGOs across the country. He has received numerous accolades for his contributions to mental health research, including a Senior Fellowship from the Nehru Memorial Museum and Library for his research on the mental health aspects of history. Dr. Sarin has also been a member of the Task Force responsible for drafting the National Mental Health Policy and has contributed to drafting mental health policies for several states in India.
  //   `,
  // },
  {
    path: Mattew,
    experience: "35",
    name: "Dr. Mathew Varghese ",
    title: "MD Psychiatry",
    position: "Clinical Advisory Board Member",
    bio: `Dr. Mathew Varghese, a distinguished Psychiatrist, brings over 35 years of expertise to our Clinical Board. With a significant tenure at NIMHANS and key roles in geriatric psychiatry services, he has made notable contributions to the field. Dr. Varghese's extensive research, collaborations with national and international organizations, and advisory board positions demonstrate his commitment to advancing mental healthcare. He has authored more than 150 publications in journals, monographs, and books on various cross-cultural aspects of mental health in developing countries.

    `,
  },
  {
    path: Nachiket,
    experience: "35",
    name: "Dr. Nachiket Mor",
    title: "PhD in Economics",
    position: "Independent Director",
    bio: `Dr. Nachiket Mor, a leader in health systems design and policy, has been appointed as an Independent Director on the board of Sukoon Healthcare, an inpatient and outpatient psychiatric facility. He recently supported the Government of Meghalaya as a member of its Mental Health Policy drafting sub-committee and currently serves as a Commissioner on the Lancet Citizens Commission on Reimagining India's Health System. Previously, Dr. Mor held the position of India Country Director for the Bill & Melinda Gates Foundation and was a member of the Planning Commission's High-Level Expert Group on Universal Healthcare. He is also known for his contributions to the financial inclusion movement in India during his tenure on the Board of Directors of the Reserve Bank of India (RBI).

    `,
  },
  {
    path: Krishna,
    experience: "5",
    name: "Dr. V. S Krishna Teja ",
    title: "MBBS , DPM , DNB",
    position: "Consultant Psychiatrist",
    designation: "Clinical Psychologist",
    bio: "As a licensed psychiatrist with more than 5 years of clinical experience working in various government mental health institutions, he specializes in the treatment of mental health disorders. His biopsychosocial approach is compassionate and personalized, consisting of evidence-based techniques, that recognizes the influence of numerous biological, psychological, and social factors on the risk of mental disorders among individuals. His primary objective is to improve the overall mental health and well-being of individuals, as well as address specific issues. He has a special interest in substance use disorders, behavioral addictions, old age mental health, and neuropsychiatry. Furthermore, he holds a certification in the management of substance and behavioral addiction from NIMHANS.    ",
  },
  {
    path: Akshita,
    experience: "6",
    name: " Akshita Shukla",
    title: "M.Phil Clinical Psychology",
    position: "Clinical Psychologist",
    designation: "Clinical Psychologist",
    bio: "Akshita Shukla is a licensed clinical Psychologist recognized by Rehabilitation Council of India (RCI) with more than 6 years of clinical practice.  She completed her M.Phil in Clinical Psychology and has a strong passion for understanding people's psyche, emotions, and behavior. She collaborates with her clients to create tailor-made treatment plans using recognized and accepted psychotherapies, relaxation therapy, and training for cognitive, behavioral, and emotional changes. Her goal is to help individuals improve their overall well-being, increase self-understanding, and create paths to the lives they want.",
  },
  {
    path: Neha,
    experience: "4",
    name: "Neha Rao ",
    title: "M.Phil Clinical Psychology",
    position: "Clinical Psychologist",
    designation: "Clinical Psychologist",
    bio: "Neha Rao is a licensed clinical Psychologist registered with the Rehabilitation Council of India, with more than 4 years of experience in various settings including outpatient clinic, de-addiction center, school, inpatient psychiatric facilities, and non-profit organizations. Her expertise includes therapeutic interventions, psychometric assessments, and community mental health. Neha's approach is trauma-informed, which involves developing mutual goals for therapy and providing a holistic evaluation of the treatment process. She has specialized training in Cognitive Behavioral Therapy for depression and is internationally certified in Solution Focused Brief Therapy. Neha has experience working with adolescents, adults, and couples, using a range of eclectic approaches and techniques to provide each client with an individualized experience",
  },
  {
    path: Aradhya,
    experience: "6",
    name: "Aradhya Awasthi ",
    title: "M.Phil Clinical Psychology",
    position: "Clinical Psychologist",
    designation: "Clinical Psychologist",
    bio: "Aradhya Awasthi is a licensed clinical Psychologist registered with the Rehabilitation Council of India with two years of clinical experience.  She has specialized training in psychological assessments and psychotherapy and strongly emphasizes the importance of a therapeutic alliance between herself and her clients. Aradhya utilizes an eclectic approach in her practice and has particular interests in neurosis, neurodevelopmental, and de-addiction. She is dedicated to breaking existing stigmas surrounding mental health and creating awareness to promote a better quality of life for individuals.",
  },
  {
    path: Sakshi,
    experience: "2",
    name: " Sakshi Gupta ",
    title: "M.Phil Clinical Psychology",
    position: "Clinical Psychologist",
    designation: "Clinical Psychologist",
    bio: "Sakshi Gupta is a licensed Clinical Psychologist registered with the Rehabilitation Council of India with two years of clinical experience. She has experience working with patients from a variety of diagnoses ranging from neurosis to psychosis. Sakshi strongly believes in the efficacy of therapeutic approaches such as cognitive-behavioral therapy, dialectical behavior therapy, and schema therapy in promoting stable mental health. She is passionate about research and strives to contribute to the field of mental health by exploring the efficacy of different therapeutic techniques.",
  },

  {
    path: Saumya,
    experience: "2",
    name: " Saumya Dobhal",
    title: "M.Phil Clinical Psychology",
    position: "Clinical Psychologist",
    designation: "Clinical Psychologist",
    bio: "Saumya Dobhal is a skilled clinical Psychologist with two years of experience, adept at providing psychological assessments and a range of therapeutic interventions for both adults and children. Her expertise lies in addressing the mental health concerns of individuals dealing with mood disorders, personality disorders, substance addiction, and more. Additionally, Saumya has a specialized focus on working with cancer patients and their caregivers, offering tailored support to meet their unique needs. She follows an eclectic approach, customizing her interventions to suit each client's specific circumstances and requirements.",
  },
  {
    path: Ramya,
    experience: "2",
    name: " Ramya RS ",
    title: "M.A. Clinical Psychology",
    position: "Counselling Psychologist",
    designation: "Clinical Psychologist",
    bio: "Ramya RS is a consultant counselling Psychologist who adopts an eclectic approach, incorporating various psychotherapies, to help individuals. She creates a safe and supportive environment for her clients where they can share their stories, gain insights into how their experiences have impacted them, and work towards creating a new, more fulfilling reality. Ramya is dedicated to helping her clients navigate their personal challenges and achieve their goals. ",
  },
  {
    path: Talveen,
    name: "Talveen Kaur Sidhu",
    title: "M.A. Applied Psychology",
    position: "Counselling Psychologist",
    designation: "Clinical Psychologist",
    bio: "Talveen Kaur Sidhu is a counselling Psychologist with a deep interest in destigmatizing mental health and promoting the importance of treating the mind with equal attention as the body. She has excellent communication skills, a strong sense of empathy, and is proficient in designing effective interventions to help individuals overcome their challenges. Talveen is committed to helping her clients achieve optimal mental well-being and lead fulfilling lives.",
  },
  {
    path: Niharika,
    experience: "6",
    name: "Niharika Sharma",
    title: "M.A. Psychology",
    position: "Counselling Psychologist",
    designation: "Clinical Psychologist",
    bio: "Ms. Niharika Sharma is a counselling Psychologist and UNESCO-CID expressive arts-based therapist. She holds a Masters in Psychology from Banaras Hindu University and has completed a year of training under the National Council of Educational Research and Training. In addition, she has also obtained an international certification in Solution-Focused Brief Therapy, which she skilfully integrates into her practice. With a profound passion for helping others, she utilizes her expertise to facilitate the clients’ transformative journey towards healing and self-discovery. Creating a safe and supportive environment, she encourages clients to explore their emotions and foster personal growth through creative modalities.",
  },
  {
    path: Jyoti,
    experience: "10",
    name: "Ms. Jyoti Singh",
    title: "M.Phil  Clinical Psychology",
    position: "Clinical Psychologist ",
    designation:
      "Consultant Clinical Psychologist Lead- Psychological Services",
    bio: "Ms. Jyoti Singh is a lead clinical psychologist at Sukoon health having MPhil in clinical psychology from IHBAS hospital Delhi, and post graduation from Delhi university, North campus. She has 10 years of experience and have worked extensively with clients with anxiety and stress related disorders, depression, substance dependence, family and marital issues. She have been trained in various therapies such as cognitive behaviour therapy (CBT) dialectical behaviour therapy ( DBT) motivational enhancement therapy (MET) couples therapy. She follows an eclectic approach in her practice.",
  },
  {
    path: Shradha,
    experience: "10",
    name: "Dr.Shradha Shejekar",
    title: "MBBS, MD Psychiatry ",
    position: "Psychiatrist",
    designation: "Consultant Psychiatrist",
    bio: "DR. SHRADHA SHEJEKAR earned her MBBS in the year 2013 from the Government College - Belgaum Institute of Medical Sciences, Karnataka. After a year's stint as a post graduate student in Anesthesia from Karnataka Institute of Medical Sciences, Hubli, Dr. Shejekar went on to pursue her full-time MD (2016-2019) in Psychiatry from Goa Medical College and was the Topper of the batch. During her residency, Dr. Shejekar has managed tertiary inpatient and outpatient care with an average patient load of 300 OPDs per day. Post her Senior Residency, Dr. Shejekar moved to Bangalore and worked as Consultant Psychiatrist at reputed multispeciality hospitals and Dementia care centres across Bangalore. She is currently practising at Sukoon Health, Delhi as a Consultant Psychiatrist. She has keen interest in Geriatric Psychiatry, Pregnancy related mental health issues amongst the plethora of psychiatric issues. She is also certified in Child and Postpartum Care (USA) and Infant feeding(GOI). Dr. Shejekar is also a renowned speaker and conducts webinars for corporates. Dr. Shejekar has also written various articles in reputed newspapers and magazines like Pinkvilla, Times of India, Hindustan Times, Mother and Baby Magazine-India's No.1 pregnancy, baby and toddler magazine to name a few. She has been a part of several radio and TV interviews as well. She is a member of the Karnataka and Indian Psychiatric Society and has publications in leading journals to her credit.",
  },
  {
    path: Zeeshan,
    experience: "8",
    name: "Dr. Zeeshan Mujawar",
    title: "MD in Psychiatry",
    position: "Psychiatrist",
    designation: "Consultant Psychiatrist",
    bio: "Dr. Zeeshan Mujawar is a distinguished psychiatrist with an impressive academic background and a remarkable 8 years of experience in the field. He graduated with an MBBS from the Government Medical College, Nagpur, and pursued an MD in Psychiatry, achieving excellence with a Gold Medal. Further enriching his experience, he completed a Senior Residency at the Institute of Human Behaviour and Allied Sciences, Delhi. His specialization lies in two distinct areas: Substance Use Disorders and Geriatric Psychiatry. His deep understanding allows him to manage a broad spectrum of conditions effectively, incorporating tailored strategies and comprehensive care for his patients. With a patient-oriented approach, Dr. Mujawar is committed to delivering exceptional psychiatric care and treatment.",
  },
  {
    path: Neeru,
    experience: "2",
    name: "Dr. Neeru Saini",
    title: "M.Phil Clinical Psychology",
    position: "Psychologist",
    designation: "Psychiatric Social Worker",
    bio: "Ms. Neeru is a dedicated and skilled psychiatric social worker having  MPhil in psychiatric social work from ABVIMS & Dr. RML Hospital, New Delhi. She has 2 years of experience in the field of mental health dealing with clients experiencing various mental health concerns. She worked with psychiatric hospitals, non-government organizations and in the community to promote mental health and dispel the stigma related to mental illness. She helps clients and their families by addressing psychological, social factors and family conflicts affecting mental well-being.",
  },
  {
    path: Sabita,
    experience: "40",
    name: "Dr. Sabita Subramanian",
    title: "B.SC(N)",
    position: "Clinical Psychologist ",
    designation: "Consultant Psychiatrist",
    bio: "Sabita has a vast and varied experience of 40 yrs both in clinical area and as an administrator, including as Director of Nursing at leading hospital groups - Indian Army, Apollo Hospitals, Max Hospitals, C K Birla Hospitals, and Aakash Healthcare. She was the nursing interface during JCI accreditation process of India's first JCI hospital. She is a certified ISO Auditor and NABH Assessor. She has also worked as faculty member of Nursing Leadership Programs, Critical Care Nursing  and Infection Control Programs at various organizations.",
  },
];
export default function OurDoctor(props) {
  const { displayButton, customPadding } = props;
  return (
    <OurDoctorsSectionWrapper removeBoldSubTitle paddingStyle={customPadding}>
      <Title
        title="Our Multidisciplinary Team"
        subTitle=""
        margin="0"
      />
      <OurDoctorsSectionParagraphText>
        With a combined experience of over 75 years, our mental health
        professionals are experts in the field of mental and physical health.
        Our multidisciplinary team comprises psychiatrists, clinical
        psychologists, occupational therapists, social workers, doctors,
        art-based therapists, physiotherapists, and visiting consultants in
        Delhi.
      </OurDoctorsSectionParagraphText>
      <DoctorCardsWrapper>
        <TestimonialSection
          noTitle
          noDotted
          forDoctors
          doctorsList={allDoctorsdata}
        />
      </DoctorCardsWrapper>
      {displayButton && (
        <div>
          <Link to="/our-doctors">
            <DefaultButton
              name="View all doctors"
              id="All_doctors"
              className="All_doctors"
            />
          </Link>
        </div>
      )}
    </OurDoctorsSectionWrapper>
  );
}
