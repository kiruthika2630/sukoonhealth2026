import React, { useEffect, startTransition } from "react";
import CloudinaryImage from "../CloudinaryImage";
import {
  ArticleInnerSectionWrapper,
  ArticleSectionFooter,
  ArticleSectionWrapper,
  ArticleCardContainer,
  SecondaryTitle,
  ArticleSubWrapper,
  SubTitleText,
  ViewAllButton,
} from "./articleSectionStyle";
import { DefaultButton } from "../button";
import { getMediaDatas } from "../../api";
import Loader from "../loader";
import { Link } from "gatsby-link";
import { NotFound } from "../career/careerStyle";
import ArticleNewCard from "../articleNewCard";
export default function Article({
  titleProp,
  subtitleProp,
  showIcons,
  urlPath,
  homeNewpage,
}) {
  const [articleData, setArticleData] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const handleGetData = () => {
    const url =
      urlPath === "blogs"
        ? "blogs?populate=*&sort=rank:asc"
        : "posts?populate=*&sort=rank:asc";
    startTransition(async () => {
      setLoading(true);
      const newdata = await getMediaDatas(url);
      const { body, status } = newdata;
      if (status === 200) {
        const { data } = body;
        setLoading(false);
        setArticleData(data);
      } else {
        setLoading(false);
      }
    });
  };
  useEffect(() => {
    handleGetData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <React.Fragment>
      {!loading ? (
        <ArticleSectionWrapper homeNewpage={homeNewpage}>
          <SecondaryTitle propsMargin="0 auto 0.5rem">
            {titleProp ? titleProp : "Blog"}
          </SecondaryTitle>
          <ArticleSubWrapper homeNewpage={homeNewpage}>
            <SubTitleText propsMargin="0 auto">
              {" "}
              {subtitleProp ? subtitleProp : "Read our recent blogs"}
            </SubTitleText>
            <ArticleCardContainer>
              {articleData.length > 0 ? (
                <ArticleInnerSectionWrapper>
                  {articleData.length > 0 &&
                    articleData.map((item, index) => {
                      if (index < 3) {
                        return (
                          <ArticleNewCard
                            dataObj={item}
                            key={item?.id || item?.title || item?.attributes?.title}
                            mediaContent={showIcons}
                            apiPath={urlPath}
                            title={titleProp}
                          />
                        );
                      }
                      return "";
                    })}
                </ArticleInnerSectionWrapper>
              ) : (
                <NotFound>
                  <b>Loading</b>
                </NotFound>
              )}
              {articleData.length > 0 && (
                <ArticleSectionFooter
                  homeNewpage={homeNewpage}
                  urlPath={urlPath}
                >
                  <Link to={urlPath === "blogs" ? "/blog" : "/media"}>
                    {homeNewpage ? (
                      <ViewAllButton>
                        View All &nbsp;
                        <CloudinaryImage
                          alt="viewall"
                          src="../../newDesignImages/homepage/back_black.svg"
                        />
                      </ViewAllButton>
                    ) : (
                      <DefaultButton
                        name="View more"
                        id="view_more_article"
                        className="view_more_article"
                      />
                    )}
                  </Link>
                </ArticleSectionFooter>
              )}
            </ArticleCardContainer>
          </ArticleSubWrapper>
        </ArticleSectionWrapper>
      ) : (
        <Loader />
      )}
    </React.Fragment>
  );
}
