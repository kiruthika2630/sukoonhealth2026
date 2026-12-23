// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  CardContentWrapper,
  CardMainWrapper,
  DotRecovery,
  LineRecovery,
  RecoveryImageWrapper,
  RecoveryMainContainer,
  RecoverySubSection,
  RecoverySubTitle,
  ResponsiveRecoveryImage,
} from "./chhatarpurRecoveryStyle";
import { ChhatarpurRecoveryArray } from "../facilitiesCommon/arrayCommonData";
import RecoveryProgressImage from "../../images/facilities/chhatarpur-facility/recover-reinvented-progress.jpg";
import ResponsiveRecoveryProgress from "../../images/facilities/chhatarpur-facility/recovery-progress-responsive.webp";
import SpanLine from "../../images/facilities/chhatarpur-facility/span_line.svg";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";

export default function ChhatarpurRecovery() {
  return (
    <MaxWidthContainer>
      <RecoveryMainContainer>
        <h3>Recovery Reinvented</h3>
        <RecoverySubTitle>
          <h5>360-Degree Approach</h5>
          <p>The most extensive and comprehensive treatment</p>
        </RecoverySubTitle>

        <CardMainWrapper>
          {ChhatarpurRecoveryArray.map((card, index) => (
            <CardContentWrapper key={index} customWidth={card.customWidth}>
              <h5>
                {card.indexValue} <DotRecovery>.</DotRecovery>
                <LineRecovery>
                  <img src={SpanLine} alt="span-line" preload="true" />
                </LineRecovery>
              </h5>
              <p dangerouslySetInnerHTML={{ __html: card.description }} />
            </CardContentWrapper>
          ))}
        </CardMainWrapper>
        <RecoverySubSection>
          <p>
            According to the treatment plan, we establish a daily schedule based
            on the following range of services:
          </p>
          <RecoveryImageWrapper
            src={RecoveryProgressImage}
            alt="recovery-progress"
          />
          <ResponsiveRecoveryImage
            src={ResponsiveRecoveryProgress}
            alt="recovery-progress"
          />
        </RecoverySubSection>
      </RecoveryMainContainer>
    </MaxWidthContainer>
  );
}
