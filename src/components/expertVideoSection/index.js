import React from "react";
import { useStaticQuery, graphql } from "gatsby";

import Title from "../../newDesignComponents/title";
import { ArticleGridSection } from "../mediaPage/mediaPageStyle";
import ArticleCard from "../articleCard";
import Pagination from "../pagination";

export default function ExpertVideoSection({
  title,
  subTitle,
  headerColor,
} = {}) {
  const data = useStaticQuery(graphql`
    query ExpertVideoSectionQuery {
      allStrapiBlog(
        filter: { knowledge_centre: { eq: true } }
        sort: { updatedAt: DESC }
      ) {
        nodes {
          Slug
          title
          description
          strapi_id
          knowledge_centre
          youtube_url
          image {
            url
          }
          mobile_image {
            url
          }
          pillar {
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
          blog_category {
            Slug
          }
          rank
          publishedAt(formatString: "")
          createdAt(formatString: "")
          updatedAt(formatString: "")
        }
      }
    }
  `);

  const ytBlogData = data?.allStrapiBlog?.nodes ?? [];

  const [paginationSecond, setPaginationSecond] = React.useState({
    page: 1,
    pageCount: 1,
    pageSize: 6,
    total: 0,
  });
  const [paginatedSecondArticles, setPaginatedSecondArticles] = React.useState(
    []
  );
  const [pageSecondList, setPageSecondList] = React.useState([]);

  React.useEffect(() => {
    const updatePageSize = () => {
      const isMobile = window.innerWidth <= 600;
      const newPageSize = isMobile ? 2 : 6;
      setPaginationSecond((prev) => ({ ...prev, pageSize: newPageSize }));
    };

    updatePageSize();
    window.addEventListener("resize", updatePageSize);
    return () => {
      window.removeEventListener("resize", updatePageSize);
    };
  }, []);

  React.useEffect(() => {
    const totalPages = Math.max(
      1,
      Math.ceil(ytBlogData.length / paginationSecond.pageSize)
    );
    setPaginationSecond((prev) => ({
      ...prev,
      page: Math.min(prev.page, totalPages),
      pageCount: totalPages,
      total: ytBlogData.length,
    }));
  }, [ytBlogData.length, paginationSecond.pageSize]);

  React.useEffect(() => {
    const startIndex = (paginationSecond.page - 1) * paginationSecond.pageSize;
    const endIndex = startIndex + paginationSecond.pageSize;
    setPaginatedSecondArticles(ytBlogData.slice(startIndex, endIndex));
  }, [
    paginationSecond.page,
    paginationSecond.pageSize,
    ytBlogData,
  ]);

  const handleYtGetData = () => {
    setPaginationSecond((prev) => ({
      ...prev,
      pageCount: Math.max(
        1,
        Math.ceil(ytBlogData.length / prev.pageSize)
      ),
      total: ytBlogData.length,
    }));
  };

  const handleYtArrowBtn = (action, pageNum) => {
    setPaginationSecond((prev) => {
      let newPage = prev.page;
      if (action === "next") newPage++;
      if (action === "prev" && prev.page > 1) newPage--;
      if (action === "number") newPage = pageNum;
      if (action === "prevLong") newPage = 1;
      if (action === "nextLong") newPage = pageSecondList.length;

      setTimeout(() => {
        const section = document.querySelector("#pagination-section");
        if (section) {
          const offsetTop =
            section.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      }, 0);
      return { ...prev, page: newPage };
    });
  };

  if (ytBlogData.length === 0) {
    return null;
  }

  const totalPages = Math.ceil(
    ytBlogData.length / paginationSecond.pageSize
  );

  return (
    <div id="pagination-section">
      <Title
        title={
          title || "Learn About Mental Health with Our Experts"
        }
        subTitle={
          subTitle ||
          "We believe recovery begins with the right knowledge and compassion. Watch our experts talk about common mental health disorders and empower you with hope for your recovery journey."
        }
        headerColor={headerColor}
      />
      <ArticleGridSection>
        {paginatedSecondArticles.map((item) => (
          <ArticleCard
            dataObj={item}
            key={item.strapi_id || item.Slug}
            mediaContent={true}
            apiPath={`video/${item.Slug}`}
            paginatedSecondSection
          />
        ))}
      </ArticleGridSection>
      {ytBlogData.length > paginationSecond.pageSize && (
        <Pagination
          pageData={paginationSecond}
          currentPage={paginationSecond?.page}
          totalPages={totalPages}
          handleBtns={handleYtArrowBtn}
          triggerSuccess={handleYtGetData}
          stateUpdate={setPaginationSecond}
          pageList={pageSecondList}
          setPageList={setPageSecondList}
        />
      )}
    </div>
  );
}
