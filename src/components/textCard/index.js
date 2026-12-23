import React from "react";
import { ParagraphText, TextCardWrapper } from "./textCardStyle";

export default function FaclityPageTextCard(props) {
  const {
    title,
    description,
    facilityhead,
    linkDescription,
    subDescription,
    hrefLink,
    hyperlink,
  } = props;
  const [target] = React.useState("_blank");
  return (
    <TextCardWrapper newDesign facilityhead={facilityhead ? true : false}>
      <h2>{title}</h2>
      {hyperlink ? (
        <ParagraphText
          dangerouslySetInnerHTML={{ __html: description }}
        ></ParagraphText>
      ) : (
        <ParagraphText>
          {description}
          {linkDescription && (
            <a href={hrefLink} target={target} rel="canonical">
              {linkDescription}{" "}
            </a>
          )}
          {subDescription && subDescription}
        </ParagraphText>
      )}
    </TextCardWrapper>
  );
}
