import React from "react";
import Title from "../title";
import {
  RevolutionaryBtnWrapper,
  RevolutionarySectionWrapper,
} from "./revolutionaryStyle";

export default function RevolutionaryComp(props) {
  const { title, subtitle, noPaddingProp, pdfUrl } = props;
  const handleButtonClick = () => {
    // const phoneNumber = "+918448156500";
    // window.location.href = `tel:${phoneNumber}`;
    window.open(pdfUrl, "_blank");
  };
  return (
    <RevolutionarySectionWrapper noPaddingProp={noPaddingProp}>
      <div>
        <Title title={title} subTitle={subtitle} />
      </div>
      <RevolutionaryBtnWrapper>
        <button onClick={handleButtonClick}>Learn more</button>
      </RevolutionaryBtnWrapper>
    </RevolutionarySectionWrapper>
  );
}
