import styled from "styled-components";
import variables from "../../styles/variables";
import { AboutUSWrapper, AboutUstextContainer } from "../aboutUS/aboutUSStyles";
import FacilitiesStyle from "../facilities/facilitiesStyle";
import { CommonPointsStyle } from "../suicideComponent/suicideStyle";
import PatientscardBg from "../../images/patientsCare/patient-bg.jpg";
import waveImage from "../../images/homePage/waveBg.png";
const { colors } = variables;

const InternationalpatientsHeader = styled(AboutUSWrapper)`
  padding: 0rem;
  button {
    padding: 1.2rem;
    font-size: 24px;
    font-family: Lato-Bold;
    font-weight: 700;
    border-radius: 5px;
    line-height: 32px;
    letter-spacing: 0em;
  }
  @media (max-width: 768px) {
    button {
      padding: 1.2rem;
      font-size: 18px;
      border-radius: 5px;
      line-height: 32px;
    }
  }
`;

const InternationaltextContainer = styled(AboutUstextContainer)`
  width: 100%;
`;
export const InternationalSpan = styled.span`
  font-family: "Lato-Regular";
  font-size: 24px;
  color: #656565;
  font-weight: 400;
  line-height: 40px;
  letter-spacing: 0em;
  @media (max-width: 768px) {
    font-size: 18px !important;
    line-height: 28px !important;
  }
`;

const InternationalHeaderBgImage = styled.img`
  width: 558px;
  height: 558px;
  @media (max-width: 1199px) and (min-width: 992px) {
    width: 390px;
    height: 390px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    width: 390px;
    height: 390px;
  }
  @media (max-width: 768px) {
    width: auto;
    height: auto;
    max-width: 300px;
    max-height: 300px;
  }
`;
const InternationalHeaderContainerImage = styled.div`
  // display: flex;
  // padding: 1rem 5rem;
  // max-width: 1440px;
  // margin: 0 auto;
  @media (max-width: 992px) and (min-width: 768px) {
    // flex-direction: column;
    // padding: 1rem 3rem;
  }
  @media (max-width: 768px) {
    // flex-direction: column;
    // align-items: center;
    // padding: 1rem;
  }
`;
const InternationalBuddyContainer = styled.div`
  margin: 0.25rem 0 3.313rem 0;
  // img {
  //   inset: -110px 0px 110px !important;
  // }
  // p {
  //   margin-bottom: 0;
  // }
  div {
    p {
      text-align-last: justify;
    }
  }
  // @media (max-width: 768px) {
  //   > section {
  //     > div {
  //       > div {
  //         height: 340px;
  //         margin-top: 5rem;
  //         max-height: 350px;
  //         > p {
  //           padding: 2rem 0px 0rem;
  //         }
  //       }
  //     }
  //   }
  // }
  @media (max-width: 768px) {
    margin: 0rem 0rem 2rem;

    // h2 {
    //   font-size: 20px !important;
    // }
  }
`;
const AminitiesInternationalContainer = styled.div`
  padding: 0 3rem;
  max-width: 1440px;
  margin: 0 auto;
  > span {
    font-family: Lato-Regular;
    font-size: 16px;
    line-height: 36px;
    letter-spacing: 0em;
    text-align: left;
    color: rgba(61, 61, 61, 1);
  }
  @media (max-width: 768px) {
    padding: 0 1rem;

    h2 {
      text-align: left;
      font-size: 20px !important;
      line-height: 21.26px;

      > span {
        font-size: 20px !important;
      }
    }
    span {
      font-size: 14px !important;
    }
  }
`;
const AminitiescardContainer = styled.div`
  padding: 0rem 3rem;
  li {
    color: #656565;
    font-family: "Lato-Regular";
    font-size: 24px;
    font-weight: 400;
    line-height: 36px;
    list-style: disc !important;
    padding: 0.3rem 0;
  }
  @media (max-width: 1199px) and (min-width: 992px) {
    li {
      font-size: 20px;
      line-height: 36px;
    }
  }
  @media (max-width: 992px) and (min-width: 768px) {
    li {
      font-size: 20px;
      line-height: 36px;
    }
  }
  @media (max-width: 768px) {
    padding: 0 1rem;
    li {
      font-size: 18px;
      line-height: 28px;
    }
  }
`;

const AminitiesCards = styled.div`
  width: -webkit-fill-available;
  background: #c7dbce;
  box-shadow: 0px 0px 7px rgba(0, 0, 0, 0.08);
  padding: 1rem;
  font-family: Lato-Regular;
  font-size: 16px;
  line-height: 29px;
  letter-spacing: 0.055em;
  text-align: left;
  border-top-right-radius: 6px;
  border-top-left-radius: 6px;
  border-bottom-right-radius: 6px;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const PatientscareContainer = styled.div`
  padding: 2rem 0rem 0rem;
`;
const PatientsCard = styled.div`
  background: url(${PatientscardBg}) no-repeat;
  height: 471px;
  background-size: cover;
  @media (max-width: 768px) {
    height: 306px;
  }
  @media (max-width: 600px) {
    height: auto;
  }
`;
const PatientsTextWrapper = styled.div`
  width: 100%;
  height: 471px;
  background: linear-gradient(
    270.62deg,
    rgba(0, 0, 0, 0.43) 100%,
    rgba(0, 0, 0, 0) 99.53%
  );
  backdrop-filter: blur(4.5px);
  > div {
    padding: 3rem;
    height: -webkit-fill-available;
    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 1440px;
    margin: 0 auto;
  }

  @media (max-width: 768px) {
    width: 100%;
    height: -webkit-fill-available;
    backdrop-filter: none;
    > div {
      padding: 2rem 1rem;
    }
  }
`;

const PatientsTextTitle = styled(FacilitiesStyle.FacilitiesTitle)``;

const PatientsTextSubTitle = styled(FacilitiesStyle.SubTitleCommonStyle)`
  font-size: 28px;
`;

const PatientsTextDescription = styled.p`
  font-family: Lato-Regular;
  font-size: 16px;
  line-height: 31px;
  letter-spacing: 0.02em;
  text-align: justify;
  text-justify: distribute;
  text-align-last: left;
  word-spacing: -1px;
  color: ${colors.light};
  width: 80%;
  @media (max-width: 768px) {
    font-size: 14px;
    line-height: 28.46px;
    width: 100%;
  }
`;

const CheckListWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 3.75rem 3rem;
  text-align: left;
  gap: 3rem;
  max-width: 1440px;
  margin: 0 auto;
  @media screen and (max-width: 1199px) and (min-width: 768px) {
    padding-top: 2.5rem;
    padding-left: 2.5rem;
  }
  @media (max-width: 768px) {
    flex-direction: column;
    padding: 2rem 1rem;
    gap: 1rem;
  }
`;
const CheckListContainer = styled.div`
  width: 30%;
  background: rgba(255, 255, 255, 1);
  border-radius: 18px;
  padding: 1rem;
  box-shadow: 0px 0px 9px rgba(0, 0, 0, 0.25);
  @media (max-width: 768px) {
    width: auto;
  }
`;
const ChecklistTitle = styled.h5`
  font-family: Lato-Bold;
  font-size: 24px;
  line-height: 36px;
  letter-spacing: 0em;
  color: #331b3b;
  margin: 1rem 0 0.3rem;
  text-transform: uppercase;
  @media screen and (max-width: 1199px) and (min-width: 768px) {
    font-size: 22px;
    line-height: 32px;
    margin-top: 4px;
  }
  @media screen and (max-width: 768px) {
    font-size: 18px;
    line-height: 28px;
    margin-top: 4px;
  }
`;
const CheckListPoints = styled(CommonPointsStyle)`
  gap: 20px;
  margin-bottom: 0.3rem;
  > span {
    font-family: "lato-regular";
    font-size: 18px;
    font-weight: 400;
    line-height: 28px;
    letter-spacing: 0px;
    color: #272727;
    @media (max-width: 1199px) and (min-width: 768px) {
      font-size: 16px;
      line-height: 24px;
    }
    @media screen and (max-width: 768px) {
      font-size: 14px;
      line-height: 22px;
    }
  }
`;

const CheckListPointsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;
const NewInternationalDesign = styled.div`
  margin: 36px 0 -3px;
  h2 {
    text-align: center;
  }
  span {
    font-family: "Lato-Regular";
    font-size: 24px;
    color: #656565;
    font-weight: 400;
    line-height: 40px;
    letter-spacing: 0em;
  }
  @media (max-width: 768px) {
    margin: 0;
    h2 {
      margin: 2.5rem 0 2rem;
    }
  }
`;
const InternationVisionWrapper = styled.div`
  background: url(${waveImage}) no-repeat;
  background-size: cover !important;
  text-align: center;
  padding: 3.5rem 3rem 3.75rem;
  @media screen and (max-width: 1199px) and (min-width: 768px) {
    padding: 2.5rem 0.75rem;
  }
  @media (max-width: 1024px) {
    background: rgba(74, 103, 82, 0.1);
  }
    @media screen and (max-width: 768px) {
      padding: 1.8rem 1rem;
    }
`;
const InternationalRespBtn = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: none;
    button {
      padding: 1.2rem;
      font-size: 18px;
      border-radius: 5px;
      line-height: 32px;
    }
  }
  @media (max-width: 350px) {
    display: none;
  }
`;
const InternationalTitleWrapper = styled.div`
  display: flex;
  justify-content: center;
  text-align: center;
  @media (max-width: 768px) {
    margin: 1rem 0 0;
    h2 {
      margin: 0 0 0.35rem;
    }
  }
`;
const CheckListMaxWidth = styled.div`
  background: rgba(237, 240, 238, 1);
`;

const FaqInternational = styled.section`
  padding: 3.75rem 0rem 2.75rem;
  @media screen and (max-width: 1199px) {
    padding: 2.5rem 0 0rem;
  }
  @media (max-width: 768px) {
    padding: 1.5rem 0rem 2rem;
  }
`;
export {
  InternationalpatientsHeader,
  InternationalHeaderBgImage,
  InternationaltextContainer,
  InternationalBuddyContainer,
  PatientsTextTitle,
  AminitiesInternationalContainer,
  AminitiescardContainer,
  AminitiesCards,
  PatientscareContainer,
  PatientsCard,
  PatientsTextWrapper,
  PatientsTextSubTitle,
  PatientsTextDescription,
  CheckListWrapper,
  CheckListContainer,
  ChecklistTitle,
  CheckListPoints,
  CheckListPointsWrapper,
  InternationalHeaderContainerImage,
  NewInternationalDesign,
  InternationVisionWrapper,
  InternationalRespBtn,
  InternationalTitleWrapper,
  CheckListMaxWidth,
  FaqInternational,
};
