// eslint-disable-next-line no-unused-vars
import React from "react";
import Article from "./Article";
import OtherLayout from "../../layouts/otherLayout";
import { Seo } from "../SEO";
import { graphql } from "gatsby";
export default function BlogDetailPage({ data }) {
  const { strapiBlog } = data;
  return (
    <OtherLayout>
      <Article post={strapiBlog} />
    </OtherLayout>
  );
}

export const pageQuery = graphql`
  query ($slug: String) {
    strapiBlog(Slug: { eq: $slug }) {
      id
      Slug
      title
      isPillar
      schema_code
      knowledge_centre
      youtube_url
      keytakeaways
      keytakeaways_description {
        data {
          keytakeaways_description
        }
      }
      image {
        url
      }
      mobile_image {
        url
      }
      updatedAt(formatString: "D MMM YYYY")
      blog_category { Slug }
      pillar {
        Slug
        Title
        Description {
          data {
            Description
          }
        }
      }
      content {
        data {
          content
        }
      }
    }
  }
`;

export const Head = (props) => {
  const seoData = props.pageContext.seo;
  const { schema_code } = props?.data?.strapiBlog || {};
  return (
    <>
      <Seo
        title={seoData.title}
        description={seoData.seo.metaDescription}
        siteUrl={seoData.url}
        image={seoData.seo.metaImage.url}
        keywords={seoData.seo.keywords}
        seoTitle={seoData.seo.metaTitle}
      />{" "}
      {schema_code && <div dangerouslySetInnerHTML={{ __html: schema_code }} />}
    </>
  );
};
