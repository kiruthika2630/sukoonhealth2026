import React from "react";

import { SecondaryHeaderH1 } from "./secondaryHeaderTitleStyle";

export default function SecondaryHeaderTitleH1({
  title,
  subTitle,
  colorChange,
  noBold,
  noBreak,
  margin,
  paraFontChange,
}) {
  const [empty] = React.useState("")
  return (
    <SecondaryHeaderH1
      colorChange={colorChange ? true : false}
      fontChangeStyle={noBold}
      margin={margin}
      spanStyle={paraFontChange}
    >
      {title}
      {noBreak ? <div>{empty}</div> : <br />}
      <span>{subTitle}</span>
    </SecondaryHeaderH1>
  );
}
