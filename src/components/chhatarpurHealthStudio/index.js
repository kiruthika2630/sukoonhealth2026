// eslint-disable-next-line no-unused-vars
import React from "react";
import Title from "../../newDesignComponents/title";
import {
  ChhatarpurHealthSection,
  HealthMobCarousel,
  HealthTitleWrapper,
  HealthWebCarousel,
} from "./chhatarpurHealthStyle";
import ChhatarpurHealthResponsive from "./chhatarpurHealthResponsive";
import ChhatarpurHealthWebCarousel from "./chhatarpurHealthWebCarousel";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";

export default function ChhatarpurHealthStudio() {
  return (
    <MaxWidthContainer>
      <ChhatarpurHealthSection>
        <HealthTitleWrapper>
          <Title
            title="Health & Well-being Studios"
            headerColor="#272727"
            subTitle="Build mental wellness through our spaces designed for recovery.<br/><br/>Our rehab centre’s health & well-being studio supports residents in reconnecting with their body and mind through therapeutic care."
            mobResponsiveFont="24px"
          />
        </HealthTitleWrapper>{" "}
        <HealthWebCarousel>
          <ChhatarpurHealthWebCarousel />
        </HealthWebCarousel>
        <HealthMobCarousel>
          {/* {healthStudioResponsiveArray.map((item) => (
            <HealthMobWrapper> */}
              <ChhatarpurHealthResponsive  />
            {/* </HealthMobWrapper>
          ))}{" "} */}
        </HealthMobCarousel>
      </ChhatarpurHealthSection>
    </MaxWidthContainer>
  );
}
