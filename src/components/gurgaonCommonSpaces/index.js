import React from "react";
import CustomModal from "../customModal";
import {
  DotsWrapper,
  SliderArrowsDotsSection,
  SliderCustomArrows,
  SliderSingleArrow,
} from "../experience/experienceSectionStyle";
import {
  CommonSpaceDotWrapper,
  GurgaonCommonSpaces,
} from "./gurgaonCommonSpaceStyle";
import OtherModallContent from "../experience/otherExperienceSection";

// import CommonSpacesFirst from "../../images/commonSpaces/commonSpaces1.jpg";
// import CommonSpacesSecond from "../../images/commonSpaces/commonSpaces2.jpg";
// import CommonSpacesThird from "../../images/commonSpaces/commonSpaces3.jpg";

import ResidentOne from "../../images/commonSpaces/Resident_1.jpg";
import ResidentTwo from "../../images/commonSpaces/Resident_2.jpg";
import ResidentThree from "../../images/commonSpaces/Resident_3.jpg";

import ArtOne from "../../images/commonSpaces/Art_1.jpg";
import ArtTwo from "../../images/commonSpaces/art_2.jpg";
import ArtThree from "../../images/commonSpaces/Art_3.jpg";

import BusinessOne from "../../images/commonSpaces/Business_1.jpg";
import BusinessTwo from "../../images/commonSpaces/Business_2.jpg";
import BusinessThree from "../../images/commonSpaces/Business_3.jpg";

import ClubOne from "../../images/commonSpaces/Club_1.jpg";
import ClubTwo from "../../images/commonSpaces/club_2.jpg";
import ClubThree from "../../images/commonSpaces/club_3.jpg";

import LibraryOne from "../../images/commonSpaces/Library_1.jpg";
import LibraryTwo from "../../images/commonSpaces/Library_2.jpg";
import LibraryThree from "../../images/commonSpaces/Library_3.jpg";

import MeditationOne from "../../images/commonSpaces/Meditation_1.jpg";
import MeditationTwo from "../../images/commonSpaces/Meditation_2.jpg";
import MeditationThree from "../../images/commonSpaces/Meditation_3.jpg";

import TherapyOne from "../../images/commonSpaces/Therapy_1.jpg";
import TherapyTwo from "../../images/commonSpaces/Therapy_2.jpg";
import TherapyThree from "../../images/commonSpaces/therapy_3.jpg";

import NursingOne from "../../images/commonSpaces/Nursing_1.jpg";
import NursingTwo from "../../images/commonSpaces/Nursing_2.jpg";
import NursingThree from "../../images/commonSpaces/Nursing_3.jpg";

import FitnessOne from "../../images/commonSpaces/fitness_1.jpg";
import FitnessTwo from "../../images/commonSpaces/fitness_2.jpg";
import FitnessThree from "../../images/commonSpaces/fitness_3.jpg";

import TerraceOne from "../../images/commonSpaces/Terrace_1.jpg";
import TerraceTwo from "../../images/commonSpaces/Terrace_2.jpg";
import TerraceThree from "../../images/commonSpaces/Terrace_3.jpg";

import DiningOne from "../../images/commonSpaces/Dining_1.jpg";
import DiningTwo from "../../images/commonSpaces/Dining_2.jpg";
import DiningThree from "../../images/commonSpaces/Dining_3.jpg";

import SpaOne from "../../images/commonSpaces/spa_1.jpg";
import SpaTwo from "../../images/commonSpaces/spa_2.jpg";
import SpaThree from "../../images/commonSpaces/spa_3.jpg";

export default function GurgaonChhatarpurRoomSuites({ forScreen }) {
  const [activeSection, setActiveSection] = React.useState(0);
  const experienceData = [
    {
      name: "Therapy Room",
      id: "therapy_room",
      component: (
        <OtherModallContent
          firstImage={forScreen === "Chhatarpur" ? TherapyOne : ResidentOne}
          secondImage={forScreen === "Chhatarpur" ? TherapyTwo : ResidentThree}
          thirdImage={forScreen === "Chhatarpur" ? TherapyThree : ResidentTwo}
          imageContent={forScreen}
          title={
            forScreen === "Chhatarpur" ? "Therapy Room" : "Resident Lounges"
          }
          description={
            forScreen === "Chhatarpur"
              ? ` A lot goes on in a person’s mind when struggling with addiction. Our alcohol and drug
              rehabilitation centres in Delhi houses a therapy room specially designed for private sessions.
              Connect with the world within yourself with highly trained, skilled, and empathetic therapists
              or clinical psychologists who are here for you. Simply relax on a sofa, sit in a comfortable
              chair, or enjoy the pool view while healing in our therapy room.`
              : `At Sukoon Psychiatry Centres, every floor has a modern resident lounge that comprises a
              dining area, movie lounge, and board game tables crafted together for an enjoyable and
              engaging healing process. Our resident lounge is equipped for art-based therapy, wellness
              classes, and group therapy sessions designed to help you express your pain points in a
              seamless manner, while we view them through your lens and formulate a therapeutic plan of
              action.
              Want to experience occupational therapy in Gurgaon? Click here to book an appointment
              with us, or book a tour for a glimpse of what your wellness journey would feel like.`
          }
        />
      ),
    },
    {
      name: "Club House",
      id: "club_house",
      component: (
        <OtherModallContent
          firstImage={forScreen === "Chhatarpur" ? ClubOne : NursingOne}
          secondImage={forScreen === "Chhatarpur" ? ClubTwo : NursingThree}
          thirdImage={forScreen === "Chhatarpur" ? ClubThree : NursingTwo}
          imageContent={forScreen}
          title={forScreen === "Chhatarpur" ? "Club House" : "Nursing Stations"}
          description={
            forScreen === "Chhatarpur"
              ? `One way of getting out of an addiction is to <a href="https://www.cumberlandheights.org/blogs/channeling-energy-in-recovery-towards-your-life-purpose/"  rel="canonical" target="_blank">channel your energy</a> to something more
              productive. Our clubhouse does exactly that for you. Disconnect from the noise and enjoy
              the pool table, foosball, board games, and much more as you channel your energy towards
              something positive.`
              : `At the Sukoon’s Psychiatry Centres, every floor has a dedicated nursing station that is staffed
              around the clock. These stations are positioned strategically and have all the necessary
              medication, equipment, and technology to provide immediate assistance in case of
              emergencies.`
          }
        />
      ),
    },
    {
      name: "Library",
      id: "library",
      component: (
        <OtherModallContent
          firstImage={forScreen === "Chhatarpur" ? LibraryOne : FitnessOne}
          secondImage={forScreen === "Chhatarpur" ? LibraryTwo : FitnessThree}
          thirdImage={forScreen === "Chhatarpur" ? LibraryThree : FitnessTwo}
          imageContent={forScreen}
          title={forScreen === "Chhatarpur" ? "Library" : "Fitness Studio"}
          description={
            forScreen === "Chhatarpur"
              ? `A good book is like an adventure. We have a well-equipped library at our deaddiction centres
              in Delhi. Choose from a wide collection of books, from fictional classics to self-help books,
              and bolster your mind.`
              : `Did you know that according to research, physical and mental health are interlinked and in
              order to boost your mental health, you must focus on building a healthy body? Knowing this
              very well, our physical therapists have curated effective training and fitness regimes that can
              help you recover both physically and mentally. Connect your body and mind during yoga and
              meditation sessions at our fully equipped fitness studio overlooking a serene terrace garden.`
          }
        />
      ),
    },
    {
      name: "Art Studio",
      id: "art_studio",
      component: (
        <OtherModallContent
          firstImage={forScreen === "Chhatarpur" ? ArtOne : TerraceOne}
          secondImage={forScreen === "Chhatarpur" ? ArtTwo : TerraceThree}
          thirdImage={forScreen === "Chhatarpur" ? ArtThree : TerraceTwo}
          imageContent={forScreen}
          title={forScreen === "Chhatarpur" ? "Art Studio" : "Terrace Garden"}
          description={
            forScreen === "Chhatarpur"
              ? `<a href=" https://www.rtor.org/2018/07/10/benefits-of-art-therapy/"  rel="canonical" target="_blank">Art is its own kind of therapy</a> that helps you recognise even those emotions that are difficult
              for you to apprehend and communicate. Create something new at the art and pottery studio
              at Sukoon’s drug and alcohol rehabilitation centres in Delhi. Explore new avenues within your
              mind as you communicate with your inner self and work towards a healthier life.`
              : `Being surrounded by nature reduces stress and increases positive emotions. At the Sukoon
              Psychiatry Centres, you can unwind and rejuvenate with tranquillity in our terrace garden
              which is lush green, spacious, and secure.`
          }
        />
      ),
    },
    {
      name: "Business Center",
      id: "business_center",
      component: (
        <OtherModallContent
          firstImage={forScreen === "Chhatarpur" ? BusinessOne : DiningOne}
          secondImage={forScreen === "Chhatarpur" ? BusinessTwo : DiningThree}
          thirdImage={forScreen === "Chhatarpur" ? BusinessThree : DiningTwo}
          imageContent={forScreen}
          title={forScreen === "Chhatarpur" ? "Business Center" : "Dining"}
          description={
            forScreen === "Chhatarpur"
              ? `Sukoon’s Recovery Centres in Delhi has been designed such that you can connect with
              yourself without having to disconnect from the world. Utilise our multi-purpose rooms with
              functioning computers, video and audio conferencing facilities, desks, chairs, and printers to
              stay updated on your work life even while in recovery. You have your own private place to
              Skype your loved ones or just get on a Zoom call to check up on your work.`
              : `Indulge in some freshly prepared food whenever your heart desires. Our room service menu
              consists of both Indian and Continental dishes prepared by exquisite chefs that can evoke a
              sense of joy with the perfect blend of flavour and tastes.`
          }
        />
      ),
    },
    {
      name: "Meditation Room",
      id: "meditation_room",
      component: (
        <OtherModallContent
          firstImage={forScreen === "Chhatarpur" ? MeditationOne : SpaOne}
          secondImage={forScreen === "Chhatarpur" ? MeditationTwo : SpaThree}
          thirdImage={forScreen === "Chhatarpur" ? MeditationThree : SpaTwo}
          imageContent={forScreen}
          title={forScreen === "Chhatarpur" ? "Meditation Room" : "Spa"}
          description={
            forScreen === "Chhatarpur"
              ? `Regain your inner joy and connect with yourself at our placid meditation centres under the
              experienced guidance of our highly skilled professionals.`
              : `Our licensed massage therapists are there to help you relax anytime in the comfort of your
              own room with a variety of spa services.`
          }
        />
      ),
    },
  ];
  const onChangeIndex = (index) => {
    const currentIndex =
      index === -1
        ? experienceData.length - 1
        : index === experienceData.length
        ? 0
        : index;
    setActiveSection(currentIndex);
  };
  const ButtonGroup = () => {
    return (
      <SliderArrowsDotsSection>
        <SliderCustomArrows>
          <SliderSingleArrow
            onClick={() => onChangeIndex(activeSection - 1)}
            initialCount={activeSection === 0 ? true : false}
          >
            <svg
              width="11"
              height="16"
              viewBox="0 0 11 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 1L2 8.34426L10 15"
                stroke={activeSection === 0 ? "#00000054" : "black"}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </SliderSingleArrow>
          <SliderSingleArrow
            onClick={() => onChangeIndex(activeSection + 1)}
            initialCount={
              activeSection === experienceData.length - 1 ? true : false
            }
          >
            <svg
              width="11"
              height="16"
              viewBox="0 0 11 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 1L9 8.34426L1 15"
                stroke={
                  activeSection === experienceData.length - 1
                    ? "#00000054"
                    : "black"
                }
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </SliderSingleArrow>
        </SliderCustomArrows>
      </SliderArrowsDotsSection>
    );
  };
  return (
    <div>
      <GurgaonCommonSpaces>
        <h5>Common Spaces</h5>
      </GurgaonCommonSpaces>
      <div>
        <CustomModal
          onPrev={() => onChangeIndex(activeSection - 1)}
          onNext={() => onChangeIndex(activeSection + 1)}
        >
          {activeSection !== undefined
            ? experienceData[activeSection].component
            : ""}
        </CustomModal>
        <ButtonGroup />
        <DotsWrapper>
          <div>
            {experienceData.map((data, index) => (
              <CommonSpaceDotWrapper
                onClick={() => onChangeIndex(index)}
                key={data.id}
                active={index === activeSection}
              />
            ))}
          </div>
        </DotsWrapper>
      </div>
    </div>
  );
}
