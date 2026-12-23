import React from "react";
import {
  DifferentRoomSection,
  ImageGridSection,
  ParagraphText,
  RoomSectionWrapper,
  TabSection,
  Title,
  ServicesGridSection,
  SingleServiceText,
  ServiceText,
  ImageContainer,
} from "./experienceSectionStyle";
import { roomSectionData } from "../facilitiesCommon/arrayCommonData";

export default function RoomSection() {
  const [activeTab, ] = React.useState(roomSectionData[0]);
  return (
    <RoomSectionWrapper>
      <Title>Rooms</Title>
      <ParagraphText>
        At the Sukoon Psychiatry Centres, each residential room is thoughtfully
        designed to aid in your recovery. Sophisticated details such as wooden
        flooring and lounge seating ensure comfort. Our modern bath amenities
        and private balconies are designed to promote relaxation and recovery.
        All our rooms are designed purposefully from a clinical standpoint and
        in accordance with standard mental health facility guidelines. What’s
        more, with the facility under the supervision of some of the top
        psychiatrists in Gurgaon, you can rest assured and ease your way towards
        a gradual yet definite recovery.
      </ParagraphText>
      <ParagraphText>
        Let us check out some of the top features of each of our rooms.
      </ParagraphText>
      <DifferentRoomSection>
        <TabSection>
          <ServicesGridSection>
            {activeTab ? (
              activeTab.servives.map((service) => (
                <SingleServiceText key={service}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="8"
                      cy="8"
                      r="5"
                      stroke="#13443E"
                      strokeWidth="6"
                    />
                  </svg>
                  <ServiceText>{service}</ServiceText>
                </SingleServiceText>
              ))
            ) : (
              <div></div>
            )}
          </ServicesGridSection>
        </TabSection>
        <ImageGridSection>
          {activeTab ? (
            activeTab.images.map((image) => (
              <ImageContainer
                width={image.width}
                key={image.url}
                responsiveWidth={image.responsiveWidth}
              >
                <img src={image.url} height={image.height} alt={image.url} preload="true"/>
              </ImageContainer>
            ))
          ) : (
            <div></div>
          )}
        </ImageGridSection>
      </DifferentRoomSection>
    </RoomSectionWrapper>
  );
}
