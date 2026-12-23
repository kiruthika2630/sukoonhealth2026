import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import CloudinaryImage from "../CloudinaryImage";
import OutsideClickHandler from "react-outside-click-handler";
import {
  InsideSukoonImageWrapper,
  InsideSukoonTextWrapper,
  InsideSukoonWrapper,
  InsideSukoonVideo,
  CloseIcon,
  InsideSukoonMaxWidthWrapper,
} from "./insideSukoonStyle";
import VideoPopUp from "./videoPopUp";
import Title from "../../newDesignComponents/title";

export default function InsideSukoon({
  titleProp,
  responsivePadding,
  subTitleProp,
  customPadding,
}) {
  const [openPopup, setOpenPopup] = React.useState(false);
  const showPopup = React.useCallback(() => {
    setOpenPopup(true);
  });
  const closePopUp = React.useCallback(() => {
    setOpenPopup(false);
  });

  return (
    <InsideSukoonWrapper
      responsiveStyle={responsivePadding}
      paddingStyle={customPadding}
    >
      <InsideSukoonMaxWidthWrapper responsiveStyle="0">
        <InsideSukoonImageWrapper>
          <div
            className="cursor"
            onClick={showPopup}
            onKeyDown={showPopup}
            role="presentation"
          >
            <CloudinaryImage
              alt="Inside sukoon take a tour"
              src="../../images/homePage/insideSukoonDotted_1.svg"
            />
          </div>
        </InsideSukoonImageWrapper>
        {openPopup && (
          <InsideSukoonVideo>
            <OutsideClickHandler onOutsideClick={closePopUp}>
              <CloseIcon role="presentation" onClick={closePopUp}>
                <StaticImage
                  alt="modal close icon"
                  className="cursor"
                  src="../../images/header/close.png"
                />
              </CloseIcon>
              <VideoPopUp />
            </OutsideClickHandler>
          </InsideSukoonVideo>
        )}
        <InsideSukoonTextWrapper>
          <Title
            title={titleProp ? titleProp : "Sukoon’s Promise"}
            subTitle={subTitleProp ? subTitleProp : ""}
          />
        </InsideSukoonTextWrapper>
      </InsideSukoonMaxWidthWrapper>
    </InsideSukoonWrapper>
  );
}
