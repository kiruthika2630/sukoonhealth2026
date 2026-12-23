import styled from "styled-components";
import {
  CommonSectionWrapper,
  ContentListWrapper,
  DelhiHeaderWrapper,
} from "../facilitiesCommon/facilitiesCommonStyle";
import {
  FacilitiesServiceHeaderText,
  // FacilitiesServiceSpan,
} from "../facilitiesServices/facilitiesServiceStyle";
import FlowerBg from "../../images/gurgaonRoomandSuites/roomsuitesFlowerBg.png";

const GurgaonRoomandSuitesWrapper = styled.section`
  background-color: #edf0ee;
`;
const GurgaonCommonWrapper = styled(CommonSectionWrapper)`
  padding: 1rem 4rem;
  background: url(${FlowerBg}) no-repeat;
  background-position: right 90%;

  @media (max-width: 1024px) {
    background: none;
  }
  @media (max-width: 768px) {
    padding: 0.5rem 0;
  }
`;
const GurgaonHeaderWrapper = styled(DelhiHeaderWrapper)`
  width: 70%;
  margin: 3rem auto 1rem auto;
  @media (max-width: 768px) {
    width: 98%;
    margin: 3rem 0 0;
    // padding: 0 0.5rem;
  }
`;

const GurgaonRoomsSuitesHeader = styled(FacilitiesServiceHeaderText)`
  text-align: center;
`;
const GurgaonHeaderSpan = styled.p`
  font-family: Lato-Regular;
  font-size: 16px;
  line-height: 31px;
  letter-spacing: 0.02em;
  // text-align: left;

  text-align: justify;
  text-justify: distribute;
  text-align-last: left;
  word-spacing: -1px;
  a {
    text-decoration: none;
    color: blue;
    &:hover {
      text-decoration: underline;
    }
  }

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 0.5rem;
  }
`;

const ImageSectionWrapper = styled.div`
  display: flex;
  padding: 0 0 2rem 0;
  flex-direction: row;
  justify-content: center;
  @media (max-width: 1024px) {
    justify-content: center;
  }
  @media (max-width: 768px) {
    padding: 0;
    display: block;
  }
`;
const ImageSubSectionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;
const ImageContentWrapper = styled.div`
  margin: 3rem 0 0 5rem;
  @media (max-width: 768px) {
    margin: 0;
    padding-left: 2rem;
  }
`;
const ImageSubContainer = styled.div`
  padding: 0.5rem 0;
  margin-left: 1rem;
  border: 1px solid #edf0ee;
  width: 100%;
  background-color: #edf0ee;
  z-index: 5;
  margin-bottom: 1rem;
  border-radius: 10px;
  img {
    margin-left: 1.05rem;
    max-width: 185px;
    max-height: 200px;
    border-radius: 10px;
    :nth-child(5) {
      display: none;
    }
  }
  @media (max-width: 1024px) {
    display: flex;
    flex-direction: row;
    gap: 12px;
    overflow-x: scroll;
    align-items: center;
    flex-wrap: wrap;
    justify-content: space-evenly;
    img {
      padding: 1rem 0;
    }
  }
  @media (max-width: 1024px) {
    margin: 0;
    padding: 0;
    width: 100%;
    img {
      margin: 0;
    }
  }
  @media (max-width: 430px) {
    flex-wrap: nowrap;
    justify-content: flex-start;
    img {
      width: 120px;
      height: 120px;

      :nth-child(5) {
        display: block;
      }
    }
  }
`;

const ImageListWrapper = styled.div`
  display: flex;
  p {
    margin: 0;
    padding: 0 1rem;
  }
`;
const GurgaonContentListWrapper = styled(ContentListWrapper)`
  padding: 0;
  gap: 5px;
  p {
    font-size: 16px;
  }
`;
const FirstImageWrapper = styled.div`
  margin-top: 5rem;
  img {
    border-radius: 10px;
    margin-top: 10vh;
  }
  @media (max-width: 1024px) {
    display: none;
  }
`;
const SecondImageSectionWrapper = styled(ImageSectionWrapper)`
  flex-direction: row-reverse;
`;
const SecondImageSubContainer = styled(ImageSubContainer)`
  width: 102%;
  margin-left: -1rem;
  // @media (max-width: 1024px) {
  //   flex-direction: row;
  //   gap: 10px;
  // }
  @media (max-width: 768px) {
    margin: 0;
  }
`;
export {
  FirstImageWrapper,
  GurgaonCommonWrapper,
  GurgaonContentListWrapper,
  GurgaonHeaderSpan,
  GurgaonHeaderWrapper,
  GurgaonRoomsSuitesHeader,
  GurgaonRoomandSuitesWrapper,
  ImageContentWrapper,
  ImageListWrapper,
  ImageSectionWrapper,
  ImageSubContainer,
  ImageSubSectionWrapper,
  SecondImageSectionWrapper,
  SecondImageSubContainer,
};
