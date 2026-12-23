// eslint-disable-next-line no-unused-vars
import React from "react";
import MediaDetailContent from "../mediaDetail/MediaDetailContent";
import OtherLayout from "../../layouts/otherLayout";
import MediaBlogContent from "../mediaDetail/mediaBlogCommon";

export default function MediaDetailComponent({ data }) {
  const { strapiNewsLetter } = data;
  return (
    <OtherLayout>
      <MediaDetailContent dataObj={strapiNewsLetter || {}} toPath="/media" />
      <MediaBlogContent />
    </OtherLayout>
  );
}
