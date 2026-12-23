import React from "react";
import {
  CommonSectionWrapper,
  ContentListWrapper,
  ContentWrapper,
  DelhiHeaderWrapper,
  DelhiImageWrapper,
  HeaderTextSpan,
  HeaderTextWrapper,
  ImageWrapper,
  ResponsiveHeaderText,
  RoomSuitesWrapper,
  SubRoomSuitesWrapper,
} from "./facilitiesCommonStyle";
import { DelhiRoomSuitesArray } from "./arrayCommonData";
import OutpatientImage from "../../images/facilities/Delhi-facility/delhirooms_op.png";
import OutpatientImageResp from "../../images/facilities/Delhi-facility/delhirooms_op_mob.png";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";

export default function DelhiRoomAndSuites() {
  const [imageAltName] = React.useState("Outpatient Services in Delhi");
  const [showMore, setShowMore] = React.useState(false);

  const toggleContent = () => {
    setShowMore(!showMore);
  };
  const RoomsContent = () => (
    <ContentWrapper odd>
      <HeaderTextWrapper delhiPage>
        <h4> Outpatient Services</h4>
      </HeaderTextWrapper>
      <DelhiImageWrapper>
        <img src={OutpatientImageResp} alt={imageAltName} preload="true" />
      </DelhiImageWrapper>
      <HeaderTextSpan>
        Outpatient Care Sukoon Centres for Mental Health houses experienced
        psychiatrists, doctors, counsellors, occupational therapists, and
        clinical psychologists in Delhi. We conduct consultations in private
        chambers to ensure complete confidentiality. We also conduct online
        consultations that can be booked here or telephonically.
      </HeaderTextSpan>
      <ResponsiveHeaderText>
        <>
          Outpatient Care Sukoon Centres for Mental Health houses experienced
          psychiatrists, doctors, counsellors, occupational therapists, and
          clinical psychologists in Delhi. We conduct consultations in private
          chambers to ensure complete confidentiality. We also conduct{" "}
          {showMore && (
            <>online consultations that can be booked here or telephonically.</>
          )}
          <span onClick={toggleContent}>
            {showMore ? "See less" : "See more.."}
          </span>
        </>
      </ResponsiveHeaderText>
    </ContentWrapper>
  );

  const ServicesContent = () => (
    <RoomSuitesWrapper id="outpatient_services">
      <SubRoomSuitesWrapper>
        <RoomsContent />
        <ImageWrapper odd>
          <img src={OutpatientImage} alt={imageAltName} preload="true" />{" "}
        </ImageWrapper>
      </SubRoomSuitesWrapper>
    </RoomSuitesWrapper>
  );

  const RoomsContainer = ({ data, odd }) => (
    <RoomSuitesWrapper id={data.heading} key={data.heading}>
      <SubRoomSuitesWrapper odd={odd}>
        <ImageWrapper odd={odd}>
          <img src={data.image} alt={data.altText ? data.altText : imageAltName} preload="true" />{" "}
        </ImageWrapper>
        <ContentWrapper odd={odd}>
          <HeaderTextWrapper delhiPage>
            <h4>{data.heading} </h4>
          </HeaderTextWrapper>
          <DelhiImageWrapper>
            <img src={data.responsiveUrl} alt={data.altText ? data.altText : imageAltName} preload="true" />{" "}
          </DelhiImageWrapper>
          <ContentListWrapper>
            <HeaderTextSpan dangerouslySetInnerHTML={{ __html: data.para }} />
            <ResponsiveHeaderText
              dangerouslySetInnerHTML={{ __html: data.responsivePara }}
            />
            {/* <>
                {data.responsivePara}
                {showMore && <>{data.spanMsg}</>}
                <span onClick={toggleContent}>
                  {showMore ? "See less" : "See more.."}
                </span>
              </>
            </ResponsiveHeaderText> */}
          </ContentListWrapper>
        </ContentWrapper>
      </SubRoomSuitesWrapper>
    </RoomSuitesWrapper>
  );
  return (
    <MaxWidthContainer>
      <CommonSectionWrapper
        margin
        width="90%"
        responsiveWidth="96%"
        delhiPadding
      >
        <DelhiHeaderWrapper width="100%">
          <ServicesContent />
        </DelhiHeaderWrapper>
        {DelhiRoomSuitesArray?.length > 0 ? (
          DelhiRoomSuitesArray.map((dataItem) => (
            <RoomsContainer
              data={dataItem}
              key={dataItem.heading}
              odd={dataItem.odd}
              responsiveText={dataItem.responsivePara}
              spanMsg={dataItem.spanMsg}
              altText={dataItem.altText}
            />
          ))
        ) : (
          <div></div>
        )}
      </CommonSectionWrapper>
    </MaxWidthContainer>
  );
}
