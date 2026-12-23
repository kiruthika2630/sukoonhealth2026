import React from "react";
import LegalDocument from "../legalDocument";
import { HeaderArray, SubArray } from "./termsAndConditionData";

const sections = SubArray.map(({ title, subTitle, nestedArray }) => ({
  id: title.toLowerCase().replace(/[^a-z]+/g, "-"),
  title,
  body: (
    <>
      {subTitle && <p>{subTitle}</p>}
      {nestedArray.length > 0 && (
        <ul>
          {nestedArray.map(({ description }) => (
            <li key={description}>{description}</li>
          ))}
        </ul>
      )}
    </>
  ),
}));

export default function TermsAndConditions() {
  return (
    <LegalDocument
      title="Terms & Conditions"
      related={{ title: "Privacy Policy", path: "/privacy-policy/" }}
      intro={HeaderArray.map(({ description }) => (
        <p key={description}>{description}</p>
      ))}
      sections={sections}
    />
  );
}
