import React from "react";
import {
  ExploreTextWrapper,
  InfraMainContentWrapper,
  OurInfraContentWrapper,
  OurInfraProgressWrapper,
  OurInfraSectionWrapper,
  TitleWrapper,
} from "./ourInfraStructureStyle";
import Title from "../title";
import { contentArray } from "../arrayNewData/arrayNewData";
import CustomProgressBar from "./progressBar";

export default function OurInfraStructure() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [, setImagesLoaded] = React.useState(false);
  const [infraData] = React.useState(contentArray);

  const handleStepClick = React.useCallback((stepIndex) => {
    setActiveStep(stepIndex);
  }, []);

  React.useEffect(() => {
    const images = infraData.map((content) => {
      const img = new Image();
      img.src = content.bg;
      return img;
    });

    let loadedImages = 0;

    const checkAllImagesLoaded = () => {
      loadedImages++;
      if (loadedImages === images.length) {
        setImagesLoaded(true);
      }
    };

    images.forEach((image) => {
      image.addEventListener("load", checkAllImagesLoaded);
    });

    return () => {
      images.forEach((image) => {
        image.removeEventListener("load", checkAllImagesLoaded);
      });
    };
  }, []);
  const activeBg = infraData[activeStep]?.bg;

  return (
    <OurInfraSectionWrapper>
      <TitleWrapper>
        <Title
          title="Our Infrastructure"
          subTitle="Our patient-centric design based on research promotes therapeutic recovery and patient experience."
          headerColor="#272727"
          maxwidthContainer
        />
      </TitleWrapper>
      <OurInfraProgressWrapper key={activeStep} bg={activeBg}>
        <InfraMainContentWrapper className={`step${activeStep}`}>
          {activeStep >= 0 && activeStep < infraData.length && (
            <OurInfraContentWrapper className={`step${activeStep}`}>
              <ExploreTextWrapper>
                <p>EXPLORE</p>
              </ExploreTextWrapper>
              <Title
                title={infraData[activeStep].title}
                subTitle={infraData[activeStep].subTitle}
                subTitleText={infraData[activeStep].subTitleText}
                hyperLinkURL={infraData[activeStep].hyperLinkURL}
                hyperLinkText={infraData[activeStep].hyperLinkText}
                target={infraData[activeStep].target}
                headerColor="#fff"
                subHeaderColor="#fff"
                lineHeight="58px"
                propsMargin="0 0 0.5rem"
              />
            </OurInfraContentWrapper>
          )}
        </InfraMainContentWrapper>
        <CustomProgressBar
          activeStep={activeStep}
          handleStepClick={handleStepClick}
        />
      </OurInfraProgressWrapper>
    </OurInfraSectionWrapper>
  );
}
