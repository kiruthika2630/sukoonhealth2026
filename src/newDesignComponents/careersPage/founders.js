import React from "react";
import { Perspectives } from "../../components/homeV22/Collections";

const founders = [
  [
    "We're not building a hospital chain. We're building proof that rigorous, humane mental healthcare can exist at scale in India—and we need people who hold that standard alongside us.",
    "Saleem Asaria",
    "Sukoon Health",
    "Co-founder",
  ],
  [
    "On campus, mental health has always been reactive. We're changing that. If you want to work on something that reaches young people before crisis—before the worst moment—this is it.",
    "Vidit Bahri",
    "Sukoon On Campus",
    "Co-founder",
  ],
];

export default function CareersFounders() {
  return (
    <Perspectives
      id="founders"
      eyebrow="Founders"
      title="Driven by Purpose, Guided by Care"
      items={founders}
    />
  );
}
