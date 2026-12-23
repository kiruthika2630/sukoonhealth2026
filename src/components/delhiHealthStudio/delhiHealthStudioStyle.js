import styled from "styled-components";
import { WhatWeDoInnerSectionWrapper } from "../whatWeDoSection/whatWeDoSectionStyle";
import {
  WhatWeDoCardDescription,
  WhatWeDoCardHeader,
  WhatWeDoCardWrapper,
} from "../whatWeDoCard/whatWeDoCardStyle";
import { DelhiHeaderWrapper } from "../facilitiesCommon/facilitiesCommonStyle";

const DelhiHealthStudioWrapper = styled(WhatWeDoInnerSectionWrapper)`
  padding: 2rem 0 4rem 0;
  gap: 2rem;
  @media (max-width: 1024px) and (min-width: 800px) {
    flex-wrap: wrap;
  }
`;
const DelhiCardWrapper = styled(WhatWeDoCardWrapper)`
  width: 90%;
  // min-width: 250px;

  @media (max-width: 1024px) and (min-width: 800px) {
    min-width: 250px;
    max-width: 250px;
  }
`;
const HealthHeaderWrapper = styled(WhatWeDoCardHeader)``;
const DelhiCardDescription = styled(WhatWeDoCardDescription)`
  font-size: 18px;
  line-height: 25px;
  letter-spacing: 0.055em;
  // text-align: left;
  text-align: justify;
  text-justify: distribute;
  text-align-last: left;
  word-spacing: -1px;
  @media (max-width: 768px) {
    font-size: 14px;
    line-height: 20px;
  }
`;
const MainHeaderWrapper = styled(DelhiHeaderWrapper)`
  margin: 1rem 0 0 0;
  @media (max-width: 768px) {
    margin: 3rem 0 0 1rem;
  }
`;
export {
  DelhiHealthStudioWrapper,
  DelhiCardWrapper,
  HealthHeaderWrapper,
  DelhiCardDescription,
  MainHeaderWrapper,
};
