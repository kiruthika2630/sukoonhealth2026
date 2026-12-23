import React from "react";
import { AddictionCardWrapper } from "./addictionSymptomsStyle";
import BulletPoint from "../../images/homePage/bullet-point.png";

export const CarouselCard = ({ cardData, stretchEqualRow }) => {
  return (
    <AddictionCardWrapper
      descriptionList={cardData.descriptionList ? true : false}
      stretchEqualRow={stretchEqualRow}
    >
      {cardData.image && <img src={cardData.image} alt="" />}
      <h2>{cardData.title}</h2>
      {cardData.description && (
        <p dangerouslySetInnerHTML={{ __html: cardData.description }} />
      )}
      {cardData.descriptionList && (
        <ul>
          {cardData.descriptionList.map((item, index) => (
            <>
              <li key={index}>
                <img src={BulletPoint} alt="bullet-points" />
                {item}
              </li>
            </>
          ))}
        </ul>
      )}
    </AddictionCardWrapper>
  );
};
