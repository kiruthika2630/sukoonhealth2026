// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  ProgressSectionWrapper,
  StepUI,
  ProgressCountPara,
} from "./ourInfraStructureStyle";
// Loaded dynamically to avoid SSR issues with react-transition-group

const CustomProgressBar = ({ activeStep, handleStepClick }) => {
  const isBrowser = typeof window !== "undefined";
  const [progressLib, setProgressLib] = React.useState(null);

  React.useEffect(() => {
    if (!isBrowser) return;
    Promise.all([
      import("react-step-progress-bar"),
      import("react-step-progress-bar/styles.css"),
    ]).then(([lib]) => {
      setProgressLib(lib);
    });
  }, [isBrowser]);

  if (!isBrowser || !progressLib) {
    return null;
  }

  const { ProgressBar, Step } = progressLib;
  const calculateProgressWidth = () => {
    const stepWidth = 100 / 4;
    return activeStep * stepWidth;
  };

  return (
    <ProgressSectionWrapper>
      <ProgressBar
        percent={calculateProgressWidth()}
        filledBackground="#13443E"
        unfilledBackground="#fff"
      >
        <Step transition="scale">
          {({ accomplished }) => (
            <StepUI onClick={() => handleStepClick(0)} active={activeStep >= 0}>
              <ProgressCountPara minWidth="205px">
                Single Rooms for
                <br />
                Privacy & Comfort
              </ProgressCountPara>
            </StepUI>
          )}
        </Step>
        <Step transition="scale">
          {({ accomplished }) => (
            <StepUI onClick={() => handleStepClick(1)} active={activeStep >= 1}>
              <ProgressCountPara minWidth="150px">
                Gender-Specific <br />
                Floors
              </ProgressCountPara>
            </StepUI>
          )}
        </Step>
        <Step transition="scale">
          {({ accomplished }) => (
            <StepUI onClick={() => handleStepClick(2)} active={activeStep >= 2}>
              <ProgressCountPara minWidth="200px">
                Therapeutic and <br />
                Recreational Spaces
              </ProgressCountPara>
            </StepUI>
          )}
        </Step>
        <Step transition="scale">
          {({ accomplished }) => (
            <StepUI onClick={() => handleStepClick(3)} active={activeStep >= 3}>
              <ProgressCountPara minWidth="110px">
                State of Art
                <br />
                Clinical Equipment
              </ProgressCountPara>
            </StepUI>
          )}
        </Step>
        <Step transition="scale">
          {({ accomplished }) => (
            <StepUI onClick={() => handleStepClick(4)} active={activeStep >= 4}>
              <ProgressCountPara minWidth="100px">
                Safety <br />
                First
              </ProgressCountPara>
            </StepUI>
          )}
        </Step>
      </ProgressBar>
    </ProgressSectionWrapper>
  );
};

export default CustomProgressBar;
