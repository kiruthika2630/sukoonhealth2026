// eslint-disable-next-line no-unused-vars
import React from "react";
import MediaDetailContent from "../mediaDetail/MediaDetailContent";
import OtherLayout from "../../layouts/otherLayout";
import MediaBlogContent from "../mediaDetail/mediaBlogCommon";
import { graphql } from "gatsby";
export default function PostDetailComponent({ data }) {
  const { strapiPost } = data;
  let newPost = {
    ...strapiPost,
    pillar: strapiPost.pillar
      ? strapiPost.pillar.map((x) => {
          return {
            ...x,
            Description: {
              data: {
                Description: x.content.data.content,
              },
            },
          };
        })
      : strapiPost.pillar,
  };
  return (
    <OtherLayout>
      <MediaDetailContent
        dataObj={newPost || {}}
        toPath="/media"
        title="media"
      />
      <MediaBlogContent />
    </OtherLayout>
  );
}

export const postPageQuery = graphql`
  query ($slug: String) {
    strapiPost(Slug: { eq: $slug }) {
      id
      Slug
      title
      isPillar
      image {
        url
      }
      mobile_image {
        url
      }
      createdAt(formatString: "")
      content {
        data {
          content
        }
      }
    }
  }
`;
