// eslint-disable-next-line no-unused-vars
import React from "react";
import "./animation.scss";
import {
  LinearColor,
  HintText,
} from "../../newDesignComponents/ourLocation/style";
import { Flip, FrontWrapper } from "./facilitiesCommonStyle";
function DiningCard(props) {
  const { dataObj, cusHeight } = props;

  return (
    <Flip>
      <FrontWrapper
        style={{
          backgroundImage: `url(${
            typeof window !== "undefined" && window.innerWidth < 768
              ? dataObj.responsiveImagePath || dataObj.imagePath
              : dataObj.imagePath
          })`,
        }}
      >
        <LinearColor cusHeight={cusHeight}></LinearColor>
        <HintText>{dataObj.name}</HintText>
      </FrontWrapper>
    </Flip>
  );
}

export default DiningCard;
