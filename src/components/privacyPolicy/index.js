import React from "react";
import LegalDocument from "../legalDocument";
import { intro, sections } from "./privacyContent";

export default function PrivacyPolicy() {
  return (
    <LegalDocument
      title="Privacy Policy"
      related={{ title: "Terms & Conditions", path: "/terms-and-condition/" }}
      intro={intro}
      sections={sections}
    />
  );
}
