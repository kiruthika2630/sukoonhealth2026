// eslint-disable-next-line no-unused-vars
import React from "react";
import MediaDetailContent from "./MediaDetailContent";
import OtherLayout from "../../layouts/otherLayout";
import MediaBlogContent from "./mediaBlogCommon";
export default function MediaDetailComponent({ data }) {
  const { strapiPost } = data;
  return (
    <OtherLayout>
      <MediaDetailContent dataObj={strapiPost || {}} toPath="/media" />
      <MediaBlogContent />
    </OtherLayout>
  );
}
