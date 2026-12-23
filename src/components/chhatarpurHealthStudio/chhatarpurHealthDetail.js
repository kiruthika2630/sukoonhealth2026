import React from "react";
import {
  DetailImageWrapper,
  DetailMainContainer,
  DetailTextWrapper,
  HealthDetailImageWrapper,
  HealthDetailMainWrapper,
  HealthDetailTitleText,
  HealthDetailTitleWrapper,
} from "./chhatarpurHealthStyle";
import LeftArrow from "../../images/facilities/chhatarpur-facility/health_studio/health_leftArrow.svg";
export default function ChhatarpurHealthDetail({ data }) {
  const handleback = () => {
    window.history.back();
  };
  React.useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <React.Fragment>
      <HealthDetailMainWrapper>
        <HealthDetailTitleWrapper>
          <HealthDetailImageWrapper>
            <img
              src={LeftArrow}
              alt="leftArrow"
              onClick={handleback}
              preload="true"
            />
          </HealthDetailImageWrapper>
          <HealthDetailTitleText>Health Studio</HealthDetailTitleText>
        </HealthDetailTitleWrapper>
        <DetailMainContainer>
          <DetailTextWrapper>
            <h3>{data?.title}</h3>
            <p>{data?.mobDescription}</p>
          </DetailTextWrapper>
          <DetailImageWrapper>
            {data?.detailImage?.map((x, index) => (
              <img
                key={index}
                src={x.detailSubImage}
                alt="detailImage"
                preload="true"
              />
            ))}
          </DetailImageWrapper>
        </DetailMainContainer>
      </HealthDetailMainWrapper>
    </React.Fragment>
  );
}
