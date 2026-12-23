import styled from "styled-components";
import {
  CommonSectionWrapper,
  DiningWrapper,
} from "../facilitiesCommon/facilitiesCommonStyle";
import ActivitiesBg from "../../images/facilities/Gurgaon-facility/delhiActivitiesBg.png";
import { FacilitiesServiceHeaderText } from "../facilitiesServices/facilitiesServiceStyle";

const ActivitesWrapper = styled(CommonSectionWrapper)`
  background: url(${ActivitiesBg}) no-repeat;
  @media (max-width: 1024px) {
    background-size: contain;
    margin: 0 auto;
  }
`;
const ActivitiesInnerWrapper = styled.div`
  display: flex;
  padding: 6rem 0;

  @media (max-width: 1024px) {
    flex-direction: column-reverse;
  }
  @media (max-width: 768px) {
    flex-direction: column-reverse;
    padding: 1rem 0;
  }
`;
const ActivitesContentWrapper = styled(DiningWrapper)`
  display: flex;
  flex-direction: column;
  margin: 4rem 0;
  @media (max-width: 768px) {
    margin: 1rem 0;
    padding-left: 1rem;
  }
`;

const ActivitiesCategory = styled.div`
  display: flex;
  padding: 1rem 0;
  p {
    margin: -0.5rem 0 0 0;
    padding: 0 1rem;
    font-family: Lato-Regular;
    font-size: 24px;
    font-weight: 700;
    line-height: 38px;
    letter-spacing: 0.02em;
    text-align: left;
  }
  @media (max-width: 768px) {
    p {
      font-size: 14px;
    }
  }
`;
const ActivitiesImageWrapper = styled.div`
  display: flex;
  padding: 2rem 0 0 0;
  img {
    padding: 0 1rem;
    border-radius: 2rem;
  }

  @media (max-width: 1300px) {
    img {
      max-width: 350px;
    }
  }
  @media (max-width: 1024px) {
    flex-direction: column;
  }
  @media (max-width: 768px) {
    padding: 0;

    img {
      padding: 0 0.5rem;
      border-radius: 1rem;
      max-width: 300px;
      margin: 0.25rem 0;
    }
  }
`;
const SubFirstImageWrapper = styled.div`
  margin-bottom: 5rem;
  @media (max-width: 768px) {
    margin: 0;
  }
`;
const SubSecondImageWrapper = styled.div`
  margin-top: 5rem;
  @media (max-width: 768px) {
    margin: 0;
  }
`;
const ActivitiesMainHeaderWrapper = styled(FacilitiesServiceHeaderText)`
  font-weight: 700;
  @media (max-width: 768px) {
    display: none;
  }
`;
const MainSubHeaderWrapper = styled(FacilitiesServiceHeaderText)`
  display: none;
  @media (max-width: 768px) {
    display: block;
    padding-left: 1rem;
    font-weight: 700;
  }
`;
export {
  ActivitesContentWrapper,
  ActivitesWrapper,
  ActivitiesCategory,
  ActivitiesImageWrapper,
  ActivitiesInnerWrapper,
  SubFirstImageWrapper,
  SubSecondImageWrapper,
  ActivitiesMainHeaderWrapper,
  MainSubHeaderWrapper,
};
