import React, { useEffect } from "react";
import { useStaticQuery, graphql, Link } from "gatsby";
import Select from "react-select";

import {
  ArticleGridSection,
  FilterLabel,
  FilterSection,
  MediaPageSection,
  MediaMainWrapper,
} from "./mediaPageStyle";
import { FormInput } from "../form/formStyle";
import ArticleCard from "../articleCard";
import Pagination from "../pagination";
// import { handleArrowBtn } from "../pagination/pageFunction";
import { NotFound } from "../career/careerStyle";
import SearchIcon from "../../images/search.png";
import Title from "../../newDesignComponents/title";
import { ViewAllButton } from "../articleSection/articleSectionStyle";
import CloudinaryImage from "../CloudinaryImage";
export default function MediaFilter(props) {
  const { selectedTab, aboutUsPage, blogListData } = props;
  const [filter, setFilter] = React.useState({
    month: "",
    category: "",
    search: "",
  });
  const [pagination, setPagination] = React.useState({
    page: 1,
    pageCount: 1,
    pageSize: 6,
    total: 0,
  });
  const [categoryList, setCategoryList] = React.useState([]);
  const [articleData, setArticleData] = React.useState([]);
  const [isNoData, setIsNoData] = React.useState(false);
  const [showRestOfComponents, setShowRestOfComponents] = React.useState(true);
  const [paginatedArticles, setPaginatedArticles] = React.useState([]);
  const [pageList, setPageList] = React.useState([]);

  const [paginatedSecondArticles, setPaginatedSecondArticles] = React.useState(
    []
  );
  const [pageSecondList, setPageSecondList] = React.useState([]);
  const [paginationSecond, setPaginationSecond] = React.useState({
    page: 1,
    pageCount: 1,
    pageSize: 6,
    total: 0,
  });

  const staticBlogList = useStaticQuery(graphql`
    query BlogQuery {
      allStrapiBlog {
        nodes {
          Slug
          title
          strapi_id
          isPillar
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
        pageInfo {
          pageCount
          perPage
          totalCount
          currentPage
        }
      }
      allStrapiBlogCategory {
        nodes {
          Slug
          strapi_id
          title
        }
      }
      allStrapiDisorderLocation {
        nodes {
          slug
          title
          strapi_id
          disorder {
            slug
          }
          image {
            url
          }
          mobile_image {
            url
          }
          updatedAt(formatString: "")
        }
        pageInfo {
          pageCount
          perPage
          totalCount
          currentPage
        }
      }
    }
  `);

  const allBlogList =
    blogListData?.allStrapiBlog?.nodes?.length > 0
      ? {
          allStrapiBlog: blogListData.allStrapiBlog,
          allStrapiBlogCategory: blogListData.allStrapiBlogCategory,
          allStrapiDisorderLocation: staticBlogList.allStrapiDisorderLocation,
        }
      : staticBlogList;
  const handleGetData = async () => {
    // setArticleData(allBlogList.allStrapiBlog.nodes);
    if (selectedTab === "disorder-location") {
      setPagination({
        ...pagination,
        pageCount: allBlogList.allStrapiDisorderLocation.pageInfo.pageCount,
        total: allBlogList.allStrapiDisorderLocation.pageInfo.totalCount,
      });
      setCategoryList([]);
    } else {
      setPagination({
        ...pagination,
        pageCount: allBlogList.allStrapiBlog.pageInfo.pageCount,
        total: allBlogList.allStrapiBlog.pageInfo.totalCount,
      });
      const categoryLists = allBlogList.allStrapiBlogCategory.nodes.map(
        (item) => {
          return {
            label: item.title,
            value: item.Slug,
          };
        }
      );
      setCategoryList(categoryLists);
    }
  };
  const handleYtGetData = async () => {
    // setArticleData(allBlogList.allStrapiBlog.nodes);
    setPaginationSecond({
      ...paginationSecond,
      pageCount: allBlogList.allStrapiBlog.pageInfo.pageCount,
      total: allBlogList.allStrapiBlog.pageInfo.totalCount,
    });
    const categoryLists = allBlogList.allStrapiBlogCategory.nodes.map(
      (item) => {
        return {
          label: item.title,
          value: item.Slug,
        };
      }
    );
    setCategoryList(categoryLists);
  };

  const handleData = (e, name) => {
    setFilter({ ...filter, [name]: e });
  };

  const handleSearchData = (e) => {
    const { name, value } = e.target;
    setFilter({ ...filter, [name]: value });
  };

  const filterData = () => {
    let sourceData = [];
    if (selectedTab === "disorder-location") {
      sourceData = allBlogList.allStrapiDisorderLocation.nodes;
    } else {
      sourceData = allBlogList.allStrapiBlog.nodes;
    }
    let filteredData = JSON.parse(JSON.stringify(sourceData));

    // Filter by category
    if (filter.category) {
      filteredData = filteredData.filter(
        (blog) => blog.blog_category?.Slug === filter.category
      );
    }

    // Filter by search term
    const searchRegex = new RegExp(filter.search, "i");
    filteredData = filteredData.filter((blog) => searchRegex.test(blog.title));

    // Sort by updatedAt in descending order
    filteredData.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    if (filteredData.length === 0) {
      setIsNoData(true);
    } else {
      setIsNoData(false);
    }
    setArticleData(filteredData);
  };

  useEffect(() => {
    filterData();
  }, [filter]);

  useEffect(() => {
    handleGetData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const mainBlogData = React.useMemo(() => {
    return articleData.filter((item) => !item.knowledge_centre);
  }, [articleData]);

  const ytBlogData = allBlogList?.allStrapiBlog?.nodes?.filter(
    (item) => item.knowledge_centre
  );

  React.useEffect(() => {
    const handleScroll = () => {
      const threshold = 300;
      if (window.scrollY > threshold) {
        setShowRestOfComponents(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  React.useEffect(() => {
    const updatePageSize = () => {
      const isMobile = window.innerWidth <= 600;
      const newPageSize = isMobile ? 2 : 6;
      setPagination((prev) => ({ ...prev, pageSize: newPageSize }));
    };

    updatePageSize(); // Initial call
    window.addEventListener("resize", updatePageSize); // Update on resize
    return () => {
      window.removeEventListener("resize", updatePageSize);
    };
  }, []);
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
    const startIndex = (pagination.page - 1) * pagination.pageSize;
    const endIndex = startIndex + pagination.pageSize;
    const paginatedData = mainBlogData.slice(startIndex, endIndex);
    setPaginatedArticles(paginatedData);
  }, [pagination.page, pagination.pageSize, mainBlogData]);

  React.useEffect(() => {
    const startIndex = (paginationSecond.page - 1) * paginationSecond.pageSize;
    const endIndex = startIndex + paginationSecond.pageSize;
    // const filteredData = ytBlogData.filter((item) => item.knowledge_centre);
    const paginatedData = ytBlogData.slice(startIndex, endIndex);
    setPaginatedSecondArticles(paginatedData);
  }, [paginationSecond.page, paginationSecond.pageSize, ytBlogData]);

  const handleArrowBtn = (action, pageNum) => {
    setPagination((prev) => {
      let newPage = prev.page;
      if (action === "next") newPage++;
      if (action === "prev" && prev.page > 1) newPage--;
      if (action === "number") newPage = pageNum;
      if (action === "prevLong") newPage = 1;
      if (action === "nextLong") newPage = pageList.length;
      setTimeout(() => {
        const section = document.querySelector("#main-blog-section");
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

  return (
    <MediaMainWrapper>
      <MediaPageSection aboutUsPage={aboutUsPage}>
        {aboutUsPage ? null : (
          <div id="main-blog-section">
            {selectedTab === "blog" && (
              <Title title="Explore Recent Blog Posts" />
            )}
          </div>
        )}

        {/* <h1 className="blog-heading">Read Our Recent Blogs</h1> */}
        {aboutUsPage ? null : (
          <FilterSection>
            <div
              className="filter-dropdown-section"
              style={{ display: "flex", alignItems: "center" }}
            >
              <FilterLabel>Filter</FilterLabel>
              <Select
                id="filter-dropdown"
                styles={{
                  control: (provided, state) => ({
                    ...provided,
                    border: state.isFocused ? "0" : "0",
                    boxShadow: state.isFocused
                      ? "0px 0px 8.5px 0px rgba(0, 0, 0, 0.05)"
                      : "0px 0px 8.5px 0px rgba(0, 0, 0, 0.05)",
                  }),
                }}
                className="filter-dropdown"
                defaultValue={filter.category}
                classNames={{
                  control: () => "filter-dropdown-control",
                  container: () => "filter-dropdown-container",
                  placeholder: () => "filter-dropdown-placeholder",
                }}
                onChange={(e) => handleData(e ? e.value : "", "category")}
                options={categoryList || []}
                placeholder="All Category"
                isClearable
              />
            </div>
            <div className="filter-search-input-wrapper">
              {!filter.search && (
                <img className="search-icon" src={SearchIcon} />
              )}
              <FormInput
                id="FilterformSearch"
                className="FilterformSearch"
                placeholderColor="rgba(193, 193, 193, 1)"
                name="search"
                padding={filter.search ? 0 : "1rem 1rem 1rem 50px"}
                placeholder={`Search`}
                onChange={handleSearchData}
              />
            </div>
          </FilterSection>
        )}
        {showRestOfComponents && (
          <>
            <div>
              {articleData.length > 0 && (
                <React.Fragment>
                  <ArticleGridSection>
                    {paginatedArticles
                      .slice(0, aboutUsPage ? 3 : articleData.length)
                      .map((item) => (
                        <ArticleCard
                          dataObj={item}
                          key={item.Slug}
                          mediaContent={
                            selectedTab === "media" || selectedTab === "blog"
                              ? true
                              : false
                          }
                          apiPath={
                            selectedTab === "media"
                              ? "media"
                              : selectedTab === "blog" || aboutUsPage
                              ? `blog/${item.Slug}`
                              : selectedTab === "disorder-location"
                              ? item.disorder?.slug
                                ? `disorders/${item.disorder.slug}/${item.slug}`
                                : `disorder-location/${item.slug}`
                              : "blogs"
                          }
                        />
                      ))}
                  </ArticleGridSection>
                  {aboutUsPage && (
                    <Link to="/blog">
                      <ViewAllButton>
                        View All &nbsp;
                        <CloudinaryImage
                          alt="viewall"
                          src="../../newDesignImages/homepage/back_black.svg"
                        />
                      </ViewAllButton>
                    </Link>
                  )}
                  {mainBlogData.length > pagination.pageSize && (
                    <>
                      {aboutUsPage ? null : (
                        <Pagination
                          pageData={pagination}
                          currentPage={pagination?.page}
                          totalPages={Math.ceil(
                            mainBlogData.length / pagination.pageSize
                          )}
                          handleBtns={handleArrowBtn}
                          triggerSuccess={handleGetData}
                          stateUpdate={setPagination}
                          pageList={pageList}
                          setPageList={setPageList}
                        />
                      )}
                    </>
                  )}
                </React.Fragment>
              )}

              {isNoData && (
                <NotFound>
                  <b>No Data Found</b>
                </NotFound>
              )}
            </div>{" "}
            {paginatedSecondArticles.length > 0 && (
              <div id="pagination-section">
                <div>
                  <Title
                    title="Learn About Mental Health with Our Experts"
                    subTitle="We believe recovery begins with the right knowledge and compassion. Watch our experts talk about common mental health disorders and empower you with hope for your recovery journey.  "
                  />
                </div>
                {ytBlogData.length > 0 && (
                  <React.Fragment>
                    <ArticleGridSection>
                      {paginatedSecondArticles
                        .slice(0, aboutUsPage ? 3 : ytBlogData.length)
                        .map((item) => (
                          <ArticleCard
                            dataObj={item}
                            key={item.title}
                            mediaContent={
                              selectedTab === "media" || selectedTab === "blog"
                                ? true
                                : false
                            }
                            apiPath={
                              selectedTab === "media"
                                ? "media"
                                : selectedTab === "blog" || aboutUsPage
                                ? `video/${item.Slug}`
                                : "blogs"
                            }
                            paginatedSecondSection
                          />
                        ))}
                    </ArticleGridSection>
                    {aboutUsPage && (
                      <Link to="/blog">
                        <ViewAllButton>
                          View All &nbsp;
                          <CloudinaryImage
                            alt="viewall"
                            src="../../newDesignImages/homepage/back_black.svg"
                          />
                        </ViewAllButton>
                      </Link>
                    )}
                    {ytBlogData.length > paginationSecond.pageSize && (
                      <>
                        {aboutUsPage ? null : (
                          <Pagination
                            pageData={paginationSecond}
                            currentPage={paginationSecond?.page}
                            totalPages={Math.ceil(
                              ytBlogData.length / paginationSecond.pageSize
                            )}
                            handleBtns={handleYtArrowBtn}
                            triggerSuccess={handleYtGetData}
                            stateUpdate={setPaginationSecond}
                            pageList={pageSecondList}
                            setPageList={setPageSecondList}
                          />
                        )}
                      </>
                    )}
                  </React.Fragment>
                )}
                {/* {
                  (paginatedSecondArticles.length = 0 && (
                    <NotFound>
                      <b>No Data Found</b>
                    </NotFound>
                  ))
                } */}
              </div>
            )}
          </>
        )}
      </MediaPageSection>
    </MediaMainWrapper>
  );
}
