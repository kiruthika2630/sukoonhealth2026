// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  ChhatarpurCardWrapper,
  CommonContentWrapper,
  CommonMobImage,
  CommonWebImage,
} from "./chhatarpurCommonStyle";

export default function ChhatarpurCommonCard({ data, active }) {
  return (
    <ChhatarpurCardWrapper active={active}>
      <CommonWebImage>
        <img src={data.webImage} alt={data.altText} />
      </CommonWebImage>
      <CommonMobImage>
        <img src={data.responsiveImage} alt={data.altText} preload="true"/>
      </CommonMobImage>
      <CommonContentWrapper>
        <h5>{data.name}</h5>
        <p>{data.description}</p>
      </CommonContentWrapper>
    </ChhatarpurCardWrapper>
  );
}
