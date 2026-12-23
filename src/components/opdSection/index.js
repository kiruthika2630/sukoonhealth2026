import React from "react";
import FaclityPageTextCard from "../textCard";
import {
  ActiveOpdImageSection,
  ActiveOpdInnerSection,
  ActiveOpdParagraphText,
  ActiveOpdSection,
  ActiveOpdTextSection,
  CloseIcon,
  OpdGridSection,
  OpdSectionWrapper,
  SingleGridSection,
  SingleInnerSection,
} from "./delhiChattarpurStyle";
import CloseImage from "../../images/opd/cancel.png";

export default function DelhiChattarpurOtp({ dataArr, titleData }) {
  const [opdSection, setOpdSection] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(null);

  const textCard = {
    title: titleData === "Chhatarpur" ? "Activities" : "Outpatient Care",
    description:
      titleData === "Chhatarpur"
        ? `You can engage your mind with a plethora of activities at Sukoon’s drug rehabilitation centres
    in Delhi. These include,`
        : `Our Psychiatry Centres has a dedicated OPD wing that houses experienced psychiatrists, doctors, counsellors, occupational therapists, and psychologists in Gurgaon. We conduct consultations in private chambers to ensure complete confidentiality. We also conduct online consultations that can be booked here or telephonically.`,
  };
  const bengaluruTextCard = {
    title: "Outpatient Care",
    description:
      "Our Psychiatry Centres has a dedicated OPD wing that houses experienced psychiatrists, doctors, counsellors, occupational therapists, and psychologists in Bengaluru. We conduct consultations in private chambers to ensure complete confidentiality. We also conduct online consultations that can be booked here or telephonically. ",
  };
  const hyderabadTextCard = {
    title: "Outpatient Care",
    description:
      "Our Psychiatry Centre features a dedicated OPD wing with experienced psychiatrists, psychologists, counsellors, and occupational therapy specialists. Recognised as one of the psychiatric hospitals in Hyderabad, we offer private, confidential consultations both in-person and online to ensure personalised care and support.",
  };

  const text =
    titleData === "Bengaluru"
      ? bengaluruTextCard
      : titleData === "Hyderabad"
      ? hyderabadTextCard
      : textCard;
  const onViewOpdSection = React.useCallback((obj) => {
    setOpdSection(obj.data);
  }, []);

  const onCloseOpdSection = React.useCallback(() => {
    setOpdSection("");
  }, []);
  const handleGridSectionClick = (data, index) => {
    if (activeIndex === index) {
      setActiveIndex(null); // Toggle off if already active
    } else {
      setActiveIndex(index); // Set the active index
    }
    onViewOpdSection({ data: data.data, active: index });
  };

  const ActiveSectionDetail = () => {
    return (
      <ActiveOpdSection
        bg={opdSection ? opdSection.bg : ""}
        active={opdSection}
      >
        <ActiveOpdInnerSection bgImage={opdSection ? opdSection.img : ""}>
          <ActiveOpdTextSection>
            <h3>{opdSection ? opdSection.title : ""}</h3>
            {opdSection && (
              <ActiveOpdParagraphText
                dangerouslySetInnerHTML={{ __html: opdSection.description }}
              ></ActiveOpdParagraphText>
            )}
          </ActiveOpdTextSection>
          <ActiveOpdImageSection>
            <CloseIcon
              onClick={onCloseOpdSection}
              alt="close opd section"
              src={CloseImage}
            />
          </ActiveOpdImageSection>
        </ActiveOpdInnerSection>
      </ActiveOpdSection>
    );
  };
  return (
    <OpdSectionWrapper>
      <FaclityPageTextCard
        title={text.title}
        description={text.description}
        hyperlink
      />
      <OpdGridSection gridPosition={titleData}>
        {dataArr.map((data, index) => (
          <SingleGridSection
            onClick={() => handleGridSectionClick(data, index)}
            bg={data.bg}
            key={data.name}
            active={activeIndex === index}
            activeBg={opdSection.img}
            backDrop={data.data.backDrop}
          >
            {activeIndex === index ? (
              <ActiveOpdInnerSection>
                <ActiveOpdTextSection>
                  <h3>{opdSection ? opdSection.title : ""}</h3>
                  {opdSection && (
                    <ActiveOpdParagraphText
                      dangerouslySetInnerHTML={{
                        __html: opdSection.description,
                      }}
                    ></ActiveOpdParagraphText>
                  )}
                </ActiveOpdTextSection>
                <ActiveOpdImageSection></ActiveOpdImageSection>
              </ActiveOpdInnerSection>
            ) : (
              <SingleInnerSection active={activeIndex === index}>
                {data.name}
              </SingleInnerSection>
            )}
          </SingleGridSection>
        ))}
        <ActiveSectionDetail />
      </OpdGridSection>
    </OpdSectionWrapper>
  );
}
