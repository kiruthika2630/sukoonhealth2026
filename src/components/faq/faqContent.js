// eslint-disable-next-line no-unused-vars
import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { FaqContentDiv, FaqImageWrapper, FaqEyebrow } from "./faqStyle";
import SecondaryHeaderTitle from "../secondaryHeaderTitle";
import Title from "../../newDesignComponents/title";

function FaqContent({ newHomepage, disorderPage, embedInParent, faqEyebrow }) {
  return (
    <>
      <FaqContentDiv
        newHomepage={newHomepage}
        $embedInParent={embedInParent}
      >
        {newHomepage ? (
          <>
            {faqEyebrow ? (
              <FaqEyebrow>{faqEyebrow}</FaqEyebrow>
            ) : null}
            <Title
              title="Frequently Asked Questions"
              mobResponsiveFont="34px"
              headerColor="#272727"
              lineHeightResp="34px"
              disorderPage={disorderPage}
            />
          </>
        ) : (
          <SecondaryHeaderTitle
            title="Frequently asked questions"
            subTitle="See what others asked"
          />
        )}
        {newHomepage ? (
          ""
        ) : (
          <FaqImageWrapper>
            <StaticImage
              alt="psychologist amico"
              src="../../images/faq/psychologist.svg"
            />
          </FaqImageWrapper>
        )}
      </FaqContentDiv>
    </>
  );
}

export default FaqContent;
