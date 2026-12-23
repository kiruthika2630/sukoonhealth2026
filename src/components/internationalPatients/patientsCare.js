import React from "react";
import {
  PatientsCard,
  PatientsTextWrapper,
} from "./internationalPatientsStyles";
import FacilitiesStyle from "../facilities/facilitiesStyle";

function PatientsCare() {
  const [PatientsHeading] = React.useState("Patient and Family Care");
  return (
    <PatientsCard>
      <PatientsTextWrapper>
        <div>
          <FacilitiesStyle.InternationalHeader>
            {PatientsHeading}
          </FacilitiesStyle.InternationalHeader>
          <FacilitiesStyle.InternationalParagraph>
            We hand-pick some of the best guest houses and hotels for your loved
            ones to stay alongside you while you are on your road to recovery.
            You can also choose from multiple safe and convenient options at
            reasonable budgets.
          </FacilitiesStyle.InternationalParagraph>
        </div>
      </PatientsTextWrapper>
    </PatientsCard>
  );
}

export default PatientsCare;
