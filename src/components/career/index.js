import React from "react";
import CareerContent from "./careerContent";
import JoinOurTeam from "./joinOurTeam";
import Faq from "../faq";
import {
  SecondaryTitleWrapper,
  AdditionalTextWrapper,
  CareerSectionParagraphText,
} from "./careerStyle";
import { SingleSectionWrapper } from "../../styles/homePageStyle";

export default function CareerPageComponent() {
  const [DataArr] = React.useState([
    {
      title: "Be A Part Of The Future Of Mental Health",
      paraText: `Welcome to Sukoon, where work is more than just a job—it's a
      transformative experience. Here, we believe that through our unique
      approach to mental healthcare we can change the way people perceive
      mental health in India.`,
    },
    {
      title: "Our Culture",
      paraText: `At Sukoon, we foster a vibrant and inclusive culture that celebrates diversity and empowers
      our teams to bring their authentic selves to work. We encourage risk-taking, innovation, and
      creative thinking to challenge the status quo and drive positive change.`,
    },
    {
      title: "Career Opportunities",
      paraText: `Join our talented team and work alongside the brightest minds, where your ideas will be
      heard, valued, and turned into reality. Whether you're passionate about psychiatry,
      
      psychology, design, technology, community building, or operations, we have a wide range of
      exciting career opportunities that match your skills and ambitions.`,
    },
    {
      title: "Employee Development",
      paraText: `We are committed to the growth and development of our employees. Through mentorship
      programs, ongoing training initiatives, and access to a global network of professionals, we
      provide the tools and support needed to advance your career and unleash your full potential.
      
      So, are you ready to shape the future of work with us?
      Explore our current job openings and join our talent community today to stay updated on
      future opportunities. Together, let's redefine what's possible.`,
    },
  ]);
  return (
    <React.Fragment>
      <JoinOurTeam />
      <AdditionalTextWrapper>
        {DataArr.map((x) => (
          <React.Fragment key={x.title}>
            <SecondaryTitleWrapper>{x.title}</SecondaryTitleWrapper>
            <CareerSectionParagraphText>
              {x.paraText}
            </CareerSectionParagraphText>
          </React.Fragment>
        ))}
      </AdditionalTextWrapper>
      <CareerContent />
      <SingleSectionWrapper margin="6rem 0 0 0">
        <Faq />
      </SingleSectionWrapper>
    </React.Fragment>
  );
}
