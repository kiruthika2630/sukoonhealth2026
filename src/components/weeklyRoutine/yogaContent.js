import React from "react";
import { StaticImage } from "gatsby-plugin-image";

import {
  YogaContainer,
  PsychiatricContainer,
  TextCardWrapper,
  ParagraphText,
  SecondaryTextWrapper,
  YogaMainWrapper,
} from "./weeklyRoutineStyle";

export default function YogaContent() {
  const [totalData] = React.useState([
    {
      title: "Yoga",
      description: `Discover the benefits of yoga with Sukoon's expert therapists. Our daily yoga routine is
        designed to improve your mood, balance your blood pressure, and promote overall good
        health. Come join us and see the positive impact on your mind and body.`,
    },
    {
      title: "Psychiatric Consultation",
      description: `At Sukoon, we believe in providing regular personalized care as a part of your daily routine
        for mental health. Our expert psychiatrists conduct regular check-up rounds with due
        diligence and review your medication, analyze your response to treatment, and manage side
        effects, if any, on a regular basis. Our psychiatrists monitor your biological functioning, vitals,
        and daily activities and review any physical signs of poor health and work towards managing
        them effectively.`,
    },
    {
      title: "Mental Gym",
      description: `Sukoon's mental gym activities are designed to be both enjoyable and beneficial, making
        them a key component of our daily routine for a healthy mind and body. We tailor the
        activities to fit your needs`,
    },
    {
      title: "Nutritionist",
      description: `The food you eat can have a significant impact on your mental health. At Sukoon, we take
        this into consideration and offer a nutritionally balanced meal plan that supports your mental
        
        and physical health. We have a dedicated nutritionist who tailors your meal plan according to
        your liking and health requirements.`,
    },
    {
      title: "Psychotherapy session",
      description: `Your mental health is our top priority at Sukoon. As part of your daily routine for mental
        health, our team of experienced psychologists conducts guided psychotherapy sessions that
        focus on helping you develop a positive outlook and build better relationships. We tailor the
        sessions to your specific needs, providing a safe and supportive environment for you to grow
        and heal.`,
    },
    {
      title: "Art Therapy session",
      description: `The use of art therapy has been proven to help improve mental health by reducing stress,
        anxiety and depression while improving cognitive function. Our art therapy sessions at
        Sukoon are tailored to your specific needs, and our compassionate therapist will guide you
        through the process of self-expression and healing.`,
    },
    {
      title: "Recreational Activities",
      description: `Building strong social connections is crucial for maintaining good mental health. At Sukoon,
        we meticulously incorporate recreational activities into your daily routine to build a healthy
        body and mind as they help you relax, and reduce stress and anxiety. At Sukoon, we
        encourage you to spend quality time with loved ones and participate in fun recreational
        activities like playing board games. These activities can help you build lasting connections
        and feel more fulfilled in your life.`,
    },
    {
      title: "Progress Monitoring",
      description: `Communication is key to successful treatment at Sukoon. We carefully monitor your mental
        health and share crucial milestones with your family as it helps in building motivation to
        ensure consistency throughout the treatment process. We provide regular updates to family
        members on the progress of their loved ones to ensure everyone is on the same page and
        working towards a common goal.`,
    },
    {
      title: "Physiotherapy",
      description: `Physiotherapy is a crucial cog in any form of recovery and is thus a vital element of your
        daily routine at Sukoon. It helps in improving a patient’s mobility, function and overall
        physical rehabilitation. Our physiotherapists begin with understanding your medical
        background and health condition. Accordingly, they prescribe exercises and assistance
        devices. You can get one-to-one sessions to address your body aches and also work
        towards your personal goals.`,
    },
    {
      title: "Night Check-up",
      description: `Sleep is essential for your body to heal and recover, and our doctors understand that. That's
        why they monitor your vital signs and medication to ensure you get the quality sleep you
        need.`,
    },
  ]);
  return (
    <YogaMainWrapper>
      {totalData.map((data, index) => (
        <React.Fragment key={data.title}>
          {index % 2 === 0 ? (
            <YogaContainer key={data.title}>
              <TextCardWrapper>
                <h2>{data.title}</h2>
                <ParagraphText>{data.description}</ParagraphText>
              </TextCardWrapper>

              <div>
                <StaticImage
                  alt="Yoga image"
                  src="../../images/weeklyRoutine/yoga.png"
                />
              </div>
            </YogaContainer>
          ) : (
            <PsychiatricContainer key={data.title}>
              <SecondaryTextWrapper>
                <h2>{data.title}</h2>
                <ParagraphText>{data.description}</ParagraphText>
              </SecondaryTextWrapper>

              <div>
                <StaticImage
                  alt="Yoga image"
                  src="../../images/weeklyRoutine/yoga.png"
                />
              </div>
            </PsychiatricContainer>
          )}
        </React.Fragment>
      ))}
    </YogaMainWrapper>
  );
}
