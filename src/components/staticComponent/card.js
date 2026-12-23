import React from "react";

import CardStyle from "./cardStyle";
import SecondaryHeaderTitle from "../secondaryHeaderTitle";
import Carousel, { consts } from "react-elastic-carousel";
import LeftArrow from "../../images/carousel/leftArrow.js";
import RightArrow from "../../images/carousel/rightArrow.js";
import LogoPatient from "../../images/accreditation/MAKE-IN-INDIA-AWARDS.png";
import Accrediation from "../../images/accreditation/Accrediadtion.png";
import MedAssit from "../../images/accreditation/ET_Award.png";

import Maketrip from "../../images/carousel/carousel-img-trip.jpg";
import APA from "../../images/carousel/Axis.jpg";
import Aetna from "../../images/carousel/CITI.jpg";
import Cigna from "../../images/carousel/HDFC.jpg";
import Care from "../../images/carousel/ICICI.jpg";
import IndusInd from "../../images/carousel/IndusInd.jpg";
import Kotak from "../../images/carousel/Kotak.jpg";
import SBI from "../../images/carousel/SBI.jpg";
import { createCloudinaryImage } from "../../utils/imageHelper";

function Card(props) {
  const { title, subTitle, types, semiText } = props;
  const carouselRef = React.useRef(null);
  // Convert imported images to Cloudinary URLs
  const AccrediationUrl = createCloudinaryImage(Accrediation, "../../images/accreditation/Accrediadtion.png");
  const MedAssitUrl = createCloudinaryImage(MedAssit, "../../images/accreditation/ET_Award.png");
  const LogoPatientUrl = createCloudinaryImage(LogoPatient, "../../images/accreditation/MAKE-IN-INDIA-AWARDS.png");
  const MaketripUrl = createCloudinaryImage(Maketrip, "../../images/carousel/carousel-img-trip.jpg");
  const APAUrl = createCloudinaryImage(APA, "../../images/carousel/Axis.jpg");
  const AetnaUrl = createCloudinaryImage(Aetna, "../../images/carousel/CITI.jpg");
  const CignaUrl = createCloudinaryImage(Cigna, "../../images/carousel/HDFC.jpg");
  const CareUrl = createCloudinaryImage(Care, "../../images/carousel/ICICI.jpg");
  const IndusIndUrl = createCloudinaryImage(IndusInd, "../../images/carousel/IndusInd.jpg");
  const KotakUrl = createCloudinaryImage(Kotak, "../../images/carousel/Kotak.jpg");
  const SBIUrl = createCloudinaryImage(SBI, "../../images/carousel/SBI.jpg");

  const imageData = [
    {
      imagePath: AccrediationUrl,
      key: "patient",
    },
    {
      imagePath: MedAssitUrl,
      key: "a1",
    },
    {
      imagePath: LogoPatientUrl,
      key: "nation1",
    },
  ];
  const cardCaurosalImage = [
    {
      imagePath: MaketripUrl,
      key: "medi assist",
    },
    {
      imagePath: APAUrl,
      key: "Axis",
    },
    {
      imagePath: AetnaUrl,
      key: "CITI",
    },
    {
      imagePath: CignaUrl,
      key: "HDFC",
    },
    {
      imagePath: CareUrl,
      key: "ICICI",
    },
    {
      imagePath: IndusIndUrl,
      key: "IndusInd",
    },
    {
      imagePath: KotakUrl,
      key: "Kotak",
    },
    {
      imagePath: SBIUrl,
      key: "SBI",
    },
  ];
  const breakPoints = [
    { width: 1, itemsToShow: 1 },
    { width: 400, itemsToShow: 2 },
    { width: 550, itemsToShow: 3 },
    { width: 768, itemsToShow: 5 },
    { width: 1200, itemsToShow: 5 },
  ];

  const MyArrow = React.useCallback(({ type, onClick, isEdge }) => {
    const pointer =
      type === consts.PREV ? (
        <LeftArrow color={"rgba(0, 0, 0, 0.33)"} isEdge={isEdge} />
      ) : (
        <RightArrow isEdge={isEdge} color={"rgba(0, 0, 0, 0.33)"} />
      );
    return (
      <CardStyle.CardCarouselArrowBtn
        onClick={onClick}
        isEdge={isEdge}
        customStyle={props.forStyle === "insurence" ? true : false}
      >
        {pointer}
      </CardStyle.CardCarouselArrowBtn>
    );
  });
  const Loop = React.useCallback((currentItem) => {
    if (currentItem.index >= 3) {
      setTimeout(() => {
        carouselRef?.current?.goTo(0);
      }, 1500);
    }
  });
  return (
    <CardStyle.CardContainer
      customStyle={props.forStyle === "insurence" ? true : false}
    >
      <CardStyle.CardWrapper customPadding="2rem 0 0rem 0">
        <SecondaryHeaderTitle
          title={title}
          subTitle={subTitle}
          nextLine={semiText ? semiText : ""}
        />
      </CardStyle.CardWrapper>
      {types === "image" ? (
        <CardStyle.CardImageWrapper>
          <Carousel
            itemsToShow={5}
            breakPoints={breakPoints}
            pagination={false}
          >
            {imageData.map((x) => (
              <img key={x.key} alt="accredtions" src={x.imagePath} preload="true"/>
            ))}
          </Carousel>
        </CardStyle.CardImageWrapper>
      ) : (
        <CardStyle.CardCarouselWrapper
          customStyle={props.forStyle === "insurence" ? true : false}
        >
          <Carousel
            renderArrow={MyArrow}
            itemsToShow={5}
            ref={carouselRef}
            breakPoints={breakPoints}
            enableAutoPlay
            autoPlaySpeed={3500}
            onChange={Loop}
            pagination={props.forStyle === "insurence" ? true : false}
          >
            {cardCaurosalImage.map((x) => (
              <img key={x.key} alt="insurance companies" src={x.imagePath} preload="true"/>
            ))}
          </Carousel>
        </CardStyle.CardCarouselWrapper>
      )}
    </CardStyle.CardContainer>
  );
}

export default Card;
