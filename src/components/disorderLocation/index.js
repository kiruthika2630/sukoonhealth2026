// eslint-disable-next-line no-unused-vars
import React from "react";
import MediaFilter from "../mediaPage/mediaFilter";
import DisorderLocationContent from "./disorderLocationContent";
import { BlogContentHeightWrapper, BlogMainWrapper } from "../blog/blogStyle";

export default function DisorderLocationPageComponent() {
  return (
    <BlogMainWrapper>
      <DisorderLocationContent />
      <BlogContentHeightWrapper>
        <MediaFilter selectedTab="disorder-location" />
      </BlogContentHeightWrapper>
    </BlogMainWrapper>
  );
}
