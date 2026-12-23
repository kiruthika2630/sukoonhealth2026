import React from "react";
import {
  GurgaonCommonWrapper,
  GurgaonHeaderSpan,
  GurgaonHeaderWrapper,
  GurgaonRoomandSuitesWrapper,
  GurgaonRoomsSuitesHeader,
} from "./gurgaonRoomandSuitesStyle";
import ImageSection from "./imageSection";

export default function GurgaonRoomandSuites({ forScreen }) {
  const [title] = React.useState("Rooms & Suites");
  return (
    <GurgaonRoomandSuitesWrapper>
      <GurgaonCommonWrapper>
        <GurgaonHeaderWrapper>
          <GurgaonRoomsSuitesHeader>{title}</GurgaonRoomsSuitesHeader>
          <GurgaonHeaderSpan>
            {forScreen === "Chhatarpur" ? (
              <>
                Our deaddiction centres in Delhi is thoughtfully designed to aid
                your recovery. Every room is luxuriously created using Italian
                marble flooring, floor-to-ceiling windows that overlook gardens
                to add a palatial grandeur, walk-in showers, and large closet
                spaces that cater to almost all your needs. While all our rooms
                are designed in accordance with the{" "}
                <a
                  href="https://india.healthfacilityguidelines.com/Guidelines/ViewPDF/HFG-India/part_c_space_standards_dimensions"
                  target="_blank"
                  rel="canonical"
                >
                  Indian Health Facility Guidelines
                </a>{" "}
                , every other station within our residential facility is
                positioned strategically with respect to the rooms so as to
                provide immediate assistance in case of emergencies. At our
                alcohol and drug rehabilitation centres in Delhi, you can relax
                your way towards a steadfast recovery. Scroll down to check out
                some of our bedrooms and get a glimpse of what your journey
                towards recovery would look like!
              </>
            ) : (
              <>
                At the Sukoon Psychiatry Centres, each residential room is
                thoughtfully designed to aid in your recovery. Sophisticated
                details such as wooden flooring and lounge seating ensure
                comfort. Our modern bath amenities and private balconies are
                designed to promote relaxation and recovery. All our rooms are
                designed purposefully from a clinical standpoint and in
                accordance with standard mental health facility guidelines.
                What’s more, with the facility under the supervision of some of
                the top psychiatrists in Gurgaon, you can rest assured and ease
                your way towards a gradual yet definite recovery.
              </>
            )}
          </GurgaonHeaderSpan>
        </GurgaonHeaderWrapper>
        <ImageSection forScreenSection={forScreen} />
      </GurgaonCommonWrapper>
    </GurgaonRoomandSuitesWrapper>
  );
}
