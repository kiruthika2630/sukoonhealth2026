import React from "react";

import { AminitiesCards } from "./internationalPatientsStyles";
function AminitiesInternational({ context }) {
  const [content] = React.useState(context);
  return <AminitiesCards>{content}</AminitiesCards>;
}

export default AminitiesInternational;
