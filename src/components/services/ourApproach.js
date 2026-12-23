// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
import Title from "../../newDesignComponents/title";
import {
  OurApproachBgImg,
  OurApproachContentWrapper,
  OurApproachList,
  OurApproachListWrapper,
  OurApproachMainContainer,
  OurApproachMainWrapper,
  OurApproachTitleWrapper,
  ResponsiveFlowerBg,
} from "./serviceStyle";

import FlowerBg from "../../images/services/our_approach_bg.png";
import MidResponsiveFlowerBg from "../../images/services/responsive_flower_bg_1199.png";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";

export default function OurApproach({ title, activeTab }) {
  const [showMore] = useState(false);
  const data = [
    {
      title: "Acute Psychiatry care",
      slug: "Acute Psychiatry Care",
      listDescription: [
        {
          description:
            "Conduct assessments and stabilise acute psychiatric symptoms and related mental health diagnoses.",
        },
        {
          description:
            "Integrate emergency services and provide round-the-clock medical supervision.",
        },
        {
          description:
            "Allocate a dedicated floor for emergencies to stabilise critical conditions within 7-10 days.",
        },
      ],
    },
    {
      title: "Geriatric Psychiatry Approach",
      slug: "Geriatric_Psychiatry",
      listDescription: [
        {
          description:
            "Deliver compassionate and holistic treatment for the elderly, addressing emotional, physical, social, and cognitive challenges.",
        },
        {
          description:
            "Administer pharmacological and psychological therapy (individual and group).",
        },
        {
          description:
            "Assign dedicated space with geriatric-friendly infrastructure and conduct daily physiotherapy sessions.",
        },
        {
          description:
            "Implement a home-based care program to address accessibility concerns for elderly patients.",
        },
      ],
    },
    {
      title: "Women-Focused Care Approach",
      slug: "Women_Focused_Care",
      listDescription: [
        {
          description:
            "Offer specialised therapy for reproductive transitions (pregnancy, postpartum, menopause) affecting women's mental health.",
        },
        {
          description:
            "Structure treatments for the postpartum period, considering the new mother and her child.",
        },
        {
          description:
            "Establish a crisis intervention unit and a dedicated women-only Psychiatric ICU.",
        },
        {
          description:
            "Allocate an exclusive residential floor for in-patient treatment with a female-only staff.",
        },
        {
          description:
            "Provide safe treatment options like <a href='/mental-health-consultation/rtms-treatment-for-mental-health/' target='_blank'>rTMS</a> to minimise the impact on the foetus.",
        },
      ],
    },
    {
      title: "Children and Adolescents Mental Health Services Approach",
      slug: "Child_Psychiatry",
      listDescription: [
        {
          description:
            "Utilise expert child psychologists specialising in teenage counselling and psychotherapeutic modalities.",
        },
        {
          description:
            "Utilise expressive <a href='/mental-health-consultation/art-therapy-for-mental-health/' target='_blank'>art</a> forms (art, drawing, music, dance, etc.) for teenage therapy.",
        },
        {
          description:
            "Offer individual and group play therapies for younger children.",
        },
        {
          description:
            "Tailor treatment to address stress and anxiety in children and adolescents, especially during stressful periods like exams.",
        },
      ],
    },
    {
      title: "Alcohol De-Addiction",
      slug: "Alcohol_Deaddiction",
      listDescription: [
        {
          description:
            "Adopt a personalised 360-degree approach, beginning with a thorough medical and physical assessment for individuals seeking alcohol de-addiction.",
        },
        {
          description:
            "Leverage outcomes from assessments to create evidence-based treatment strategies through collaboration among our multidisciplinary team.",
        },
        {
          description:
            "Allocate a dedicated floor for emergencies to stabilise critical conditions within 7-10 days.",
        },
        {
          description:
            "Offer holistic rehabilitation services, including dedicated health and wellness studios and a personalised daily schedule to ensure effective recovery.",
        },
        {
          description:
            "Conduct weekly group and family therapy sessions to help build interpersonal relationships and accelerate recovery.",
        },
      ],
    },
    {
      title: "Drug De Addiction",
      slug: "Drug_Deaddiction",
      listDescription: [
        {
          description:
            "Employ a comprehensive approach to drug de-addiction, involving a team of psychiatrists, clinical psychologists, counsellors, and art-based therapists.",
        },
        {
          description:
            "Address various aspects of drug addiction, including biological dependence, psychological challenges, behavioural patterns, and social support.",
        },
        {
          description:
            "Provide evidence-based rehabilitation services and drug detoxification programs tailored to specific substances.",
        },
        {
          description:
            "Promote integrated approaches to ensure comprehensive support for individuals overcoming drug addiction.",
        },
        {
          description:
            "Provide continued care with regular individual, group and family therapy sessions.",
        },
      ],
    },
    {
      title: "Habit De-Addiction",
      slug: "Habit_Deaddiction",
      listDescription: [
        {
          description:
            "Implement a comprehensive, evidence-based treatment process to manage habit addiction, addressing both biological and psychosocial factors.",
        },
        {
          description:
            "Utilise rehabilitation services and treatment tools such as pharmacotherapy, brain stimulation, and psychotherapy.",
        },
        {
          description:
            "Ensure the highest quality of care for habit addictions, including internet gaming, mobile usage, gambling, pornography, and sex addiction.",
        },
        {
          description:
            "Adopt a personalised and 360 degree approach to detoxification, de addiction and relapse prevention.",
        },
        {
          description:
            "Guide individuals towards a balanced and healthier lifestyle through a holistic approach to habit de-addiction.",
        },
      ],
    },
    {
      title: "Talk Therapy",
      slug: "Clinical_Psychology",
      listDescription: [
        {
          description:
            "Trained clinical psychologists and psychiatrists diagnose and treat emotional, behavioural, and adjustment concerns.",
        },
        {
          description:
            "Focus on improving overall quality of life and addressing acute symptoms in emergencies.",
        },
        {
          description: "Diverse psychotherapy treatment services offered.",
        },
      ],
    },
    {
      title: "Mental Health Counselling",
      slug: "Counselling_Psychology",
      listDescription: [
        {
          description: "Prioritisation of therapist-patient confidentiality.",
        },
        {
          description:
            "Well-equipped therapy rooms with comfortable seating, ample sunlight, white noise sound machines, and a touch of nature.",
        },
        {
          description:
            "Emphasis on privacy and comfort throughout the facility.",
        },
      ],
    },
    {
      title: "Art Therapy",
      slug: "Art-Based_Therapy",
      listDescription: [
        {
          description:
            "Uses expressive arts for emotional expression through various mediums.",
        },
        {
          description:
            "Personalised treatment in a dedicated art therapy studio with a variety of materials and secure storage.",
        },
      ],
    },
    {
      title: "rTMS Treatment",
      slug: "RTMS_Treatments",
      listDescription: [
        {
          description:
            "Effective rTMS sessions conducted by highly trained staff",
        },
        {
          description: "Brief yet intensive sessions (15 - 45 minutes).",
        },
        {
          description:
            "Dedicated room for clients and their families or attendants.",
        },
      ],
    },
    {
      title: "Remediation Therapy",
      slug: "remediation",
      listDescription: [
        {
          description:
            "Dedicated special educators using evidence-based teaching methods.",
        },
        {
          description:
            "Step-by-step content coverage, considering each student's pace, with regular follow-ups and evaluations.",
        },
      ],
    },
    {
      title: "Psychoanalytic Therapy",
      slug: "Psychoanalytical_Therapy",
      listDescription: [
        {
          description:
            "Ensures therapist-patient confidentiality with equipped therapy rooms for comfort and privacy.",
        },
        {
          description:
            "Focus on improving overall client quality of life through empathetic and personalised care.",
        },
      ],
    },
    {
      title: "Occupational Therapy",
      slug: "Occupational_Therapy",
      listDescription: [
        {
          description:
            "Addresses barriers to optimal functioning through personalised interventions.",
        },
        {
          description:
            "Enhances existing skills, creates opportunities, and modifies the environment.",
        },
      ],
    },
    {
      title: "Psychiatry",
      slug: "psychiatry",
      listDescription: [
        {
          description:
            "Creates a safe, effective, and progressive environment for high-quality psychiatric treatment.",
        },
        {
          description:
            "Handles mental health emergencies and provides in-patient treatment with fully equipped facilities.",
        },
      ],
    },
    {
      title: "Psycho-Oncology",
      slug: "Psycho-Oncology",
      listDescription: [
        {
          description:
            "Develops personalised treatment plans in collaboration with psychiatrists and clinical psychologists.",
        },
        {
          description:
            "Improves coping skills and communication in cancer care.",
        },
      ],
    },
    {
      title: "Psychometric Tests",
      slug: "Psychometric_Testing",
      listDescription: [
        {
          description:
            "Provides compassionate care under experienced mental health <a href='/our-doctors/' target='_blank'>professionals.</a>",
        },
        {
          description:
            "Administers and interprets psychometric tests to curate effective treatment plans.",
        },
        {
          description:
            "Creates a welcoming and non-judgmental environment for optimal mental health and wellness.",
        },
        {
          description:
            "Diagnostic Assessments: These tests are used to diagnose specific mental health conditions such as ADHD (Attention Deficit Hyperactivity Disorder), autism, and mood disorders.",
        },
      ],
    },
    {
      title: "Ketamine Infusion Therapy",
      slug: "Ketamine",
      listDescription: [
        {
          description:
            "Low-dose IV ketamine is administered in every session.",
        },
        {
          description:
            "Delivered in a controlled, clinical setting. ",
        },
        {
          description:
            "Jointly conducted by Anesthetists and Psychiatrists.",
        },
      ],
    },
    {
      title: "ECT Treatment",
      slug: "Electroconvulsive Therapy",
      listDescription: [
        {
          description:
            "Performed under short general anesthesia.",
        },
        {
          description:
            "Delivered using modern, precision-based machines.",
        },
        {
          description:
            "Administered by Anesthetists and Psychiatrists with advanced training in ECT. ",
        },
      ],
    },
  ];

  const ApproachSubArray = data.filter((item) => item.slug === activeTab);
  const ApproachArray = showMore ? ApproachSubArray : ApproachSubArray;
  // const handleClick = () => {
  //   setShowMore(!showMore);
  // };
  return (
    <>
      {ApproachArray.length > 0 && (
        <MaxWidthContainer>
          <OurApproachMainContainer>
            <OurApproachBgImg src={FlowerBg} alt="flower-bg" />
            <ResponsiveFlowerBg src={MidResponsiveFlowerBg} alt="flower-bg" />
            <OurApproachTitleWrapper>
              <Title headerColor="#272727" title="Our Approach" />
            </OurApproachTitleWrapper>

            <OurApproachMainWrapper title={title} showMore={showMore}>
              {/* {title === "rehabilitation" && (
                <OurApproachRehabilition>
                  Our rehabilitation services adopt a personalised 360-degree
                  approach, beginning with a thorough medical and physical
                  assessment. This includes a comprehensive evaluation encompassing
                  psychosocial, nutritional, and lifestyle aspects. Leveraging the
                  outcomes of these assessments, our multidisciplinary team,
                  comprising psychiatrists, psychologists, occupational therapists,
                  social workers, and nurses, collaborate to craft a detailed,
                  evidence-based treatment strategy. Our collective focus is on
                  individualised care, encompassing detoxification, de-addiction,
                  relapse prevention, and rehabilitation. Through careful
                  assessment, diagnosis, and targeted interventions, we strive to
                  address various forms of addiction, supporting you or your loved
                  one on the path to recovery.
                </OurApproachRehabilition>
              )} */}
              {ApproachArray.map((approach, index) => (
                <OurApproachContentWrapper key={index}>
                  <h5>
                    {/* {`${(index + 1).toString().padStart(2, "0")} `}
                    <span>//</span> */}
                    {approach.title}
                  </h5>
                  <OurApproachList>
                    {approach.listDescription.map((list, listIndex) => (
                      <OurApproachListWrapper
                        key={listIndex}
                        dangerouslySetInnerHTML={{ __html: list.description }}
                      />
                    ))}
                  </OurApproachList>
                </OurApproachContentWrapper>
              ))}
            </OurApproachMainWrapper>

            {/* <OurApproachBtn>
              <DailyShowMoreButton
                style={{ display: "flex" }}
                onClick={handleClick}
              >
                {showMore ? "Show less" : "Show more"}
                <span>
                  <img src={showMore ? UpArrow : DownArrow} alt="down-arrow" />
                </span>
              </DailyShowMoreButton>
            </OurApproachBtn> */}
          </OurApproachMainContainer>
        </MaxWidthContainer>
      )}
    </>
  );
}
