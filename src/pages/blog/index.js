import React from "react";
import { graphql } from "gatsby";
import BlogPageComponent from "../../components/blog";
import OtherLayout from "../../layouts/otherLayout";
import { Seo } from "../../components/SEO";
import { seoUrlsMatch } from "../../utils/siteUrl";

const Articles = ({ data }) => {
  return (
    <OtherLayout>
      <BlogPageComponent
        posts={data.posts.nodes}
        categories={data.categories.nodes}
        feature={data.feature.nodes[0]}
      />
    </OtherLayout>
  );
};

export default Articles;

export const Head = (props) => {
  const seoData = props.data.allStrapiSeo.nodes.filter(
    (item) =>
      seoUrlsMatch(item.url, "https://www.sukoonhealth.com/blog/") ||
      seoUrlsMatch(item.url, "https://www.sukoonhealth.com/blogs/"),
  );
  const pageSeo = seoData.length ? seoData[0] : {};

  return (
    <Seo
      title={pageSeo?.title || "Blog"}
      description={pageSeo?.seo?.metaDescription || "Sukoon Health"}
      siteUrl={pageSeo?.url || "https://www.sukoonhealth.com/blog/"}
      image={
        pageSeo?.seo?.metaImage?.url ||
        "https://www.sukoonhealth.com/static/efd3d9e26b744ff3fcf665be2c370692/22283/mbllogo.webp"
      }
      keywords={pageSeo?.seo?.keywords || "Sukoon Health"}
      seoTitle={pageSeo?.seo?.metaTitle || "Sukoon Health"}
    />
  );
};

export const query = graphql`
  query MyBlogsQuery {
    categories: allStrapiBlogCategory(sort: { title: ASC }) {
      nodes {
        Slug
        title
      }
    }
    posts: allStrapiBlog(sort: { updatedAt: DESC }) {
      nodes {
        Slug
        title
        knowledge_centre
        image {
          url
        }
        updatedAt(formatString: "D MMM YYYY")
        blog_category {
          Slug
        }
      }
    }
    feature: allStrapiBlog(
      filter: { knowledge_centre: { ne: true } }
      sort: { updatedAt: DESC }
      limit: 1
    ) {
      nodes {
        Slug
        content { data { content } }
        pillar { Description { data { Description } } }
      }
    }
    allStrapiSeo {
      nodes {
        title
        url
        seo {
          metaTitle
          metaDescription
          keywords
          metaImage {
            url
          }
          metaViewport
        }
      }
    }
  }
`;
