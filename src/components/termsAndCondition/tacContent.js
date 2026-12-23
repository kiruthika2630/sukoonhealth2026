// eslint-disable-next-line no-unused-vars
import React from "react";
import { HeaderArray, SubArray } from "./termsAndConditionData";
import {
  ContentHeaderWrapper,
  ContentMapWrapper,
  ContentParagraphWrapper,
  ContentSubHeader,
} from "./termsAndConditionStyle";
import Title from "../../newDesignComponents/title";

export default function TacContent() {
  return (
    <ContentHeaderWrapper>
      <Title title="Terms and Conditions" subTitle="" responsiveSubline h1Tag />
      <ContentParagraphWrapper>
        {HeaderArray?.length > 0 ? (
          HeaderArray.map((subHead) => (
            <p key={subHead.description}>{subHead.description} </p>
          ))
        ) : (
          <div></div>
        )}
      </ContentParagraphWrapper>
      <ContentSubHeader>
        {SubArray?.length > 0 ? (
          SubArray.map((list) => (
            <ContentMapWrapper key={list.title}>
              <h4>{list.title} </h4>
              <p>{list.subTitle}</p>
              {list.nestedArray.map((subList) => (
                <ul key={subList.description}>
                  <li>{subList.description}</li>
                </ul>
              ))}
            </ContentMapWrapper>
          ))
        ) : (
          <div></div>
        )}
      </ContentSubHeader>
    </ContentHeaderWrapper>
  );
}
