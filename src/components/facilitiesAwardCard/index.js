import React from "react";
import {
  AwardCardWrapper,
  TextWrapper,
  HeadingStyle,
  ContentText,
  ImageWrapper,
} from "./facilitiesAwardStyle";

export default function AwardCard({ heading, src, label }) {
  const [AwardObj] = React.useState({
    head: heading,
    hint: label,
    image: src,
  });
  return (
    <AwardCardWrapper>
      <ImageWrapper>
        <div>
          <img src={AwardObj.image} alt={AwardObj.hint} preload="true"/>
        </div>
      </ImageWrapper>
      <TextWrapper>
        <ContentText>{AwardObj.hint}</ContentText>
        <HeadingStyle>{AwardObj.head}</HeadingStyle>
      </TextWrapper>
    </AwardCardWrapper>
  );
}
