// eslint-disable-next-line no-unused-vars
import React, { useEffect, useRef } from "react";
import "./animation.scss";
import {
  LinearColor,
  HintText,
  BtnWrap,
  TextContainer,
  RotateIcon,
} from "./style";
import { PrimaryLargeButton } from "../../components/button";
import { Link } from "gatsby";
import { getUrlFromImportPath } from "../../utils/cloudinary";
import ClickBackArrow from "../../images/facilities/click_back_icon.svg";
const LocationArrow = getUrlFromImportPath(
  "../../newDesignImages/homepage/locate_img.svg"
);
function Card(props) {
  const { dataObj, cusHeight, minWidthCus } = props;
  const [isLoaded, setIsLoaded] = React.useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLoaded(true);
        }
      },
      { rootMargin: "100px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);
  return (
    <div className="flip">
      <div
        ref={ref}
        className="front"
        style={{
          backgroundImage: isLoaded
            ? `url(${
                typeof window !== "undefined" && window.innerWidth < 768
                  ? dataObj.responsiveImagePath || dataObj.imagePath
                  : dataObj.imagePath
              })`
            : "none",
        }}
      >
        <RotateIcon src={ClickBackArrow} alt="ClickBackArrow" />
        <LinearColor cusHeight={cusHeight}></LinearColor>
        <HintText>{dataObj.name}</HintText>
      </div>
      <div className="back">
        <TextContainer>
          <h2>{dataObj.location}</h2>
          <p dangerouslySetInnerHTML={{ __html: dataObj.description }}></p>
        </TextContainer>
        {cusHeight ? (
          <BtnWrap>
            <Link></Link>
            <span></span>
          </BtnWrap>
        ) : (
          <BtnWrap>
            <a href={dataObj.path} target="_blank">
              <PrimaryLargeButton
                name="Learn more"
                id="appoinmentBook"
                className="appoinmentBook"
                type="submit"
              />
            </a>

            <span>
              <a href={dataObj.mapLocation} target="_blank" rel="nofollow">
                Locate On Map{" "}
                <img src={LocationArrow} alt="locate_arrow" preload="true" />
              </a>
            </span>
          </BtnWrap>
        )}
      </div>
    </div>
  );
}

export default Card;
