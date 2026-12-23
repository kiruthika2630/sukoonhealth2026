import React from "react";

import { SecondaryTitle } from "./secondaryHeaderTitleStyle";

export default function SecondaryHeaderTitle(props) {
  const [nextLineStr] = React.useState("");
  const {
    title,
    subTitle,
    colorChange,
    noBold,
    paraFontChange,
    nextLine,
    newDesign,
    spanMargin,
    newResponsiveChanges,
  } = props;
  return (
    <SecondaryTitle
      colorChange={colorChange ? true : false}
      fontChangeStyle={noBold}
      spanStyle={paraFontChange}
      newDesign={newDesign}
      spanMargin={spanMargin}
      newResponsiveChanges={newResponsiveChanges}
    >
      {title}
      <br />
      <span className={title === "Blog" ? "blog-sub-title" : ""}>
        {subTitle}
      </span>
      {nextLine !== nextLineStr && <span>{nextLine}</span>}
    </SecondaryTitle>
  );
}
