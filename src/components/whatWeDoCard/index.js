import React from "react";

import {
  WhatWeDoCardDescription,
  WhatWeDoCardHeader,
  WhatWeDoCardWrapper,
  VisionImageWrapper,
} from "./whatWeDoCardStyle";

export default function WhatWeDoCard({ cardObj, cardfor }) {
  const [objData] = React.useState(cardObj);
  return (
    <WhatWeDoCardWrapper customWidth={cardfor === "vision" ? true : false}>
      {cardfor === "vision" ? (
        <VisionImageWrapper>
          <img alt={objData.title} src={objData.path} />
        </VisionImageWrapper>
      ) : (
        <img alt={objData.title} src={objData.path} />
      )}
      <WhatWeDoCardHeader>{objData.title}</WhatWeDoCardHeader>
      <WhatWeDoCardDescription>{objData.description}</WhatWeDoCardDescription>
    </WhatWeDoCardWrapper>
  );
}
