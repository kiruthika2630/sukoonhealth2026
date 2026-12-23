// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  OurLocationContainer,
  OurLocationContainerFlat,
  TitleWrapper,
  LocationsCardWrapper,
} from "./style";
import Title from "../title";
import Card from "./card.js";
import StaticCard from "./staticCard.js";
import { locationData } from "../arrayNewData/arrayNewData";

function OurLocation({
  isStatic,
  customTitle,
  customSubTitle,
  locations,
  /** When true, no extra horizontal padding / max-width — matches parent column (e.g. PageWrapper). */
  alignWithParent,
}) {
  const cardsToRender = locations && locations.length > 0 ? locations : locationData;

  const subTitleText = customSubTitle !== undefined ? customSubTitle : "Each of our mental health facilities support your recovery with spaces that offer privacy, safety and unmatched comfort.";

  const Container = alignWithParent ? OurLocationContainerFlat : OurLocationContainer;

  return (
    <Container>
      <TitleWrapper>
        <Title
          title={customTitle || "Our Locations"}
          subTitle={subTitleText}
        />
      </TitleWrapper>
      <LocationsCardWrapper style={isStatic ? { justifyContent: "flex-start" } : {}}>
        {cardsToRender.map((item, index) => (
          <React.Fragment key={item.name || index}>
            {isStatic ? (
              <StaticCard dataObj={item} />
            ) : (
              <Card dataObj={item} gapCardTitle={index} minWidthCus />
            )}
          </React.Fragment>
        ))}
      </LocationsCardWrapper>
    </Container>
  );
}

export default OurLocation;
