// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  HealthFlowerBg,
  HealthMainImageWrapper,
  HealthStudioContentWrapper,
  HealthStudioImageWrapper,
  HealthStudioMainWrapper,
  HealthSubImageWrapper,
} from "./chhatarpurHealthStyle";
import FlowerBg from "../../images/facilities/chhatarpur-facility/health_studio/healthStudioFlowerBg.png";

export default function ChhatarpurHealthCard({ data }) {
  return (
    <HealthStudioMainWrapper>
      <HealthStudioImageWrapper>
        <HealthMainImageWrapper>
          {data.image.map((image) => (<img src={image.name} alt={image.alt} preload="true"/>))}
        </HealthMainImageWrapper>
        <HealthSubImageWrapper>
          {data.subImages.map((image) => (<img src={image.name} alt={image.alt} preload="true"/>))}
          {data.superSubImages.map((image) => (<img src={image.name} alt={image.alt} preload="true"/>))}
        </HealthSubImageWrapper>
      </HealthStudioImageWrapper>
      <HealthStudioContentWrapper>
        <h5>{data.title}</h5>
        {data.subTitle && <h5>{data.subTitle}</h5>}
        <p>{data.description}</p>
      </HealthStudioContentWrapper>
      <HealthFlowerBg>
        <img src={FlowerBg} alt="flower-bg" preload="true"/>
      </HealthFlowerBg>
    </HealthStudioMainWrapper>
  );
}
