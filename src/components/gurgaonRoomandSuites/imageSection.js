import React from "react";
import {
  GurgaonRoomsSuitesArray,
  ChattarpurRoomsSuitesArray,
} from "../facilitiesCommon/arrayCommonData";

import {
  FirstImageWrapper,
  GurgaonContentListWrapper,
  ImageContentWrapper,
  ImageSectionWrapper,
  ImageSubContainer,
  ImageSubSectionWrapper,
  SecondImageSectionWrapper,
  SecondImageSubContainer,
} from "./gurgaonRoomandSuitesStyle";

import {
  FacilityDot,
  FacilityDotSpan,
  HeaderTextWrapper,
  NumberListWrapper,
  SubListWrapper,
} from "../facilitiesCommon/facilitiesCommonStyle";
import FacilitiesDot from "../../images/facilities/facilities-list-dot.png";

export default function ImageSection({ forScreenSection }) {
  const [suiteArray] = React.useState(
    forScreenSection === "Chhatarpur"
      ? ChattarpurRoomsSuitesArray
      : GurgaonRoomsSuitesArray
  );

  const FirstImageContent = ({ data, index }) => (
    <ImageSectionWrapper>
      <ImageSubSectionWrapper>
        <ImageContentWrapper>
          <HeaderTextWrapper>
            <h4>{data.heading} </h4>
          </HeaderTextWrapper>
          <GurgaonContentListWrapper>
            {data.listData.map((list) => (
              <React.Fragment key={`${data.heading}_${list.id}`}>
                <SubListWrapper>
                  {list.firstList?.length > 0 ? (
                    list.firstList.map((first) => (
                      <NumberListWrapper key={first.subList}>
                        <FacilityDot>
                          <FacilityDotSpan src={FacilitiesDot} />
                        </FacilityDot>

                        <p>{first.subList}</p>
                      </NumberListWrapper>
                    ))
                  ) : (
                    <div></div>
                  )}
                </SubListWrapper>
                <SubListWrapper>
                  {list.secondList?.length > 0 ? (
                    list.secondList.map((second) => (
                      <NumberListWrapper key={second.subList}>
                        <FacilityDot>
                          <FacilityDotSpan src={FacilitiesDot} />
                        </FacilityDot>

                        <p>{second.subList}</p>
                      </NumberListWrapper>
                    ))
                  ) : (
                    <div></div>
                  )}
                </SubListWrapper>
                <SubListWrapper>
                  {list.thirdList?.length > 0 ? (
                    list.thirdList.map((third) => (
                      <NumberListWrapper key={third.subList}>
                        <FacilityDot>
                          <FacilityDotSpan src={FacilitiesDot} />
                        </FacilityDot>

                        <p>{third.subList}</p>
                      </NumberListWrapper>
                    ))
                  ) : (
                    <div></div>
                  )}
                </SubListWrapper>
              </React.Fragment>
            ))}
          </GurgaonContentListWrapper>
        </ImageContentWrapper>
        <ImageSubContainer>
          <img alt="roomsandsuites" src={data.subImageOne} />
          <img alt="roomsandsuites" src={data.subImageTwo} />
          <img alt="roomsandsuites" src={data.subImageThird} />
          <img alt="roomsandsuites" src={data.subImageFourth} />
          <img alt="roomsandsuites" src={data.mainImage} />
        </ImageSubContainer>
      </ImageSubSectionWrapper>
      <FirstImageWrapper evenMargin={index % 2 === 0 ? true : false}>
        <img alt="roomsandsuites" src={data.mainImage} />
      </FirstImageWrapper>
    </ImageSectionWrapper>
  );

  const SecondImageContent = ({ data }) => (
    <SecondImageSectionWrapper>
      <ImageSubSectionWrapper>
        <ImageContentWrapper>
          <HeaderTextWrapper>
            <h4>{data.heading} </h4>
          </HeaderTextWrapper>
          <GurgaonContentListWrapper>
            {data.listData.map((list) => (
              <React.Fragment key={`${data.heading}_${list.id}`}>
                <SubListWrapper>
                  {list.firstList?.length > 0 ? (
                    list.firstList.map((first) => (
                      <NumberListWrapper key={first.subList}>
                        <FacilityDot>
                          <FacilityDotSpan src={FacilitiesDot} />
                        </FacilityDot>

                        <p>{first.subList}</p>
                      </NumberListWrapper>
                    ))
                  ) : (
                    <div></div>
                  )}
                </SubListWrapper>
                <SubListWrapper>
                  {list.secondList?.length > 0 ? (
                    list.secondList.map((second) => (
                      <NumberListWrapper key={second.subList}>
                        <FacilityDot>
                          <FacilityDotSpan src={FacilitiesDot} />
                        </FacilityDot>

                        <p>{second.subList}</p>
                      </NumberListWrapper>
                    ))
                  ) : (
                    <div></div>
                  )}
                </SubListWrapper>
                <SubListWrapper>
                  {list.thirdList?.length > 0 ? (
                    list.thirdList.map((third) => (
                      <NumberListWrapper key={third.subList}>
                        <FacilityDot>
                          <FacilityDotSpan src={FacilitiesDot} />
                        </FacilityDot>

                        <p>{third.subList}</p>
                      </NumberListWrapper>
                    ))
                  ) : (
                    <div></div>
                  )}
                </SubListWrapper>
              </React.Fragment>
            ))}
          </GurgaonContentListWrapper>
        </ImageContentWrapper>
        <SecondImageSubContainer>
          <img alt="roomsandsuites" src={data.subImageOne} />
          <img alt="roomsandsuites" src={data.subImageTwo} />
          <img alt="roomsandsuites" src={data.subImageThird} />
          <img alt="roomsandsuites" src={data.subImageFourth} />
          <img alt="roomsandsuites" src={data.mainImage} />
        </SecondImageSubContainer>
      </ImageSubSectionWrapper>
      <FirstImageWrapper>
        <img alt="roomsandsuites" src={data.mainImage} />
      </FirstImageWrapper>
    </SecondImageSectionWrapper>
  );
  return (
    <React.Fragment>
      {" "}
      {suiteArray?.length > 0 ? (
        suiteArray.map((data, index) => (
          <React.Fragment key={data.heading}>
            {index % 2 !== 0 ? (
              <SecondImageContent data={data} index={index} />
            ) : (
              <FirstImageContent data={data} index={index} />
            )}
          </React.Fragment>
        ))
      ) : (
        <div></div>
      )}
    </React.Fragment>
  );
}
