// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  FlowerImage,
  WhatWeDoInnerSectionWrapper,
  WhatWeDoSectionWrapper,
  DashedCircleDiv,
  WhatWEDoContainer,
  WhatWeDoheaderContainer,
} from "./whatWeDoSectionStyle";
import SecondaryHeaderTitle from "../secondaryHeaderTitle";
import WhatWeDoCard from "../whatWeDoCard";
import FlowerBgImage from "../../images/homePage/whatwedo.png";
export default function index({
  titleProp,
  fromPath,
  dataArray,
  noBackImage,
  paddingStyle,
}) {
  return (
    <WhatWEDoContainer>
      <WhatWeDoSectionWrapper forBg={fromPath} customMargin="2rem 0">
        <WhatWeDoheaderContainer style={paddingStyle}>
          <SecondaryHeaderTitle
            title={titleProp ? titleProp : "How can we help?"}
            subTitle="Why Sukoon?"
          />
        </WhatWeDoheaderContainer>
        <WhatWeDoInnerSectionWrapper styleFor={fromPath}>
          {dataArray.map((dataObj) => (
            <WhatWeDoCard
              key={dataObj.title}
              cardObj={dataObj}
              cardfor={fromPath}
            />
          ))}
        </WhatWeDoInnerSectionWrapper>
        {noBackImage ? (
          <div></div>
        ) : (
          <FlowerImage alt="background " src={FlowerBgImage} />
        )}
      </WhatWeDoSectionWrapper>
      <DashedCircleDiv />
    </WhatWEDoContainer>
  );
}
