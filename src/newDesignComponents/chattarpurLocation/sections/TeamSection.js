import React, { useRef } from "react";
import { Experts } from "../../../components/homeV22/Collections";
import { Consultation } from "../../../components/homeV22/Contact";

export default function TeamSection({ members, groups }) {
  const dialog = useRef(null);
  const team = [...members].sort(
    (a, b) => Number(b.multidisciplinary_team?.Slug === "psychiatrist") -
      Number(a.multidisciplinary_team?.Slug === "psychiatrist"),
  );

  return (
    <>
      <Experts
        id="team"
        title="Meet Our Multidisciplinary Team"
        description="Led by Dr. Jatin Tarwani, one of India's foremost addiction psychiatrists, our multidisciplinary team delivers personalised, coordinated care within a shared clinical framework."
        members={team}
        groups={groups}
        showAll
        consult={() => dialog.current.showModal()}
      />
      <Consultation dialog={dialog} />
    </>
  );
}
