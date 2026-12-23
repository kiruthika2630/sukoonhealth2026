// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  MedantaContainer,
  MedantaImageWrapper,
  MedantaMainWrapper,
  MedantaRespImage,
  MedantaWebImage,
} from "./medantaStyle";
import CronusWeb from "../../newDesignImages/medanta/cronus_web.png";
import MedantaWeb from "../../newDesignImages/medanta/medanta_web.png";
import MedantaResp from "../../newDesignImages/medanta/medanta_resp.png";
import CronusResp from "../../newDesignImages/medanta/cronus_resp.png";

export default function MedantaComponent({ title }) {
  return (
    <MedantaMainWrapper>
      <MedantaContainer>
        <p>
          {title === "Gurgaon"
            ? "Sukoon Health is privileged to collaborate with Medanta Hospital as our general healthcare partner for our acute facility residents."
            : "Sukoon Health is privileged to collaborate with Cronus Hospital as our general healthcare partner for our Recovery Centre residents."}
        </p>
        <MedantaImageWrapper>
          <MedantaWebImage
            src={title === "Gurgaon" ? MedantaWeb : CronusWeb}
            alt="medanta-hospital"
          />
          <MedantaRespImage
            src={title === "Gurgaon" ? MedantaResp : CronusResp}
            alt="medanta-hospital"
          />
        </MedantaImageWrapper>
      </MedantaContainer>
    </MedantaMainWrapper>
  );
}
