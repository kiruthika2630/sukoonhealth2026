import React from "react";
import { Link } from "gatsby";
import {
  ArticleCardFooterSection,
  ArticleCardHeader,
  ArticleCardWrapper,
  ArticleIconSection,
  ArticleImageWrapper,
  ArticleLabel,
  ArticleSubWrapper,
} from "./articleNewCardStyle";
import Article from "../../images/header/moreMenu.png";
import RightArrow from "../../images/homePage/blog-right-arrow.svg";
import FB from "../../images/mediaDetail/fb.svg";
import Instagram from "../../images/mediaDetail/instagram.svg";
export default function ArticleNewCard(props) {
  const { dataObj, apiPath, title } = props;
  const [imageAltName] = React.useState("article post");
  // Support both Strapi v4 (dataObj.attributes.field) and v5 (dataObj.field) structures
  const slug = dataObj?.Slug || dataObj?.attributes?.Slug;
  const url = dataObj?.url || dataObj?.attributes?.url;
  const articleTitle = dataObj?.title || dataObj?.attributes?.title;
  const createdAt = dataObj?.createdAt || dataObj?.attributes?.createdAt;
  const imageUrl = dataObj?.image?.url || dataObj?.image?.data?.attributes?.url || dataObj?.attributes?.image?.data?.attributes?.url;
  const content = dataObj?.content?.data?.content || dataObj?.attributes?.content?.data?.content;
  const isPillar = dataObj?.isPillar || dataObj?.attributes?.isPillar;
  const pillarData = dataObj?.pillar || dataObj?.attributes?.pillar;
  function calculateReadingTime(description, wordsPerMinute = 200) {
    if (!description) {
      return 0;
    }
    // Count the number of words in the description
    const wordCount = description.length;

    // Calculate reading time in minutes
    const readingTimeMinutes = Math.ceil(wordCount / wordsPerMinute);

    return readingTimeMinutes;
  }

  function calculateDaysAgo(dateString) {
    const currentDate = new Date();
    const providedDate = new Date(dateString);

    // Calculate the difference in milliseconds
    const timeDifference = currentDate - providedDate;

    // Calculate the difference in days
    const daysDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

    // Determine the appropriate message based on the difference
    if (daysDifference === 0) {
      return "Today";
    } else if (daysDifference === 1) {
      return "1 day ago";
    } else {
      return `${daysDifference} days ago`;
    }
  }
  return (
    <ArticleCardWrapper>
      <ArticleImageWrapper>
        {props.title !== "Blog" ? (
          <Link to={url}>
            <img
              alt={imageAltName}
              src={imageUrl || Article}
            />
          </Link>
        ) : (
          <img
            alt={imageAltName}
            src={imageUrl || Article}
          />
        )}
      </ArticleImageWrapper>
      <ArticleIconSection>
        <ArticleLabel>
          {createdAt
            ? `${calculateDaysAgo(createdAt)}`
            : ""}{" "}
        </ArticleLabel>
        {/* {mediaContent && ( */}
        <div>
          <a
              href="https://www.instagram.com/sukoonhealth"
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginRight: "28px", display: "inline-block", cursor: "pointer", border: "none", background: "none", padding: 0 }}
          >
            <img
              width={30}
              height={30}
              src={Instagram}
              alt="instagram"
              preload="true"
            />
          </a>

            <a
              href="https://www.facebook.com/sukoonhealth/"
              target="_blank"
              rel="noopener noreferrer"
            >
            <img
              width={30}
              height={30}
              src={FB}
              alt="facebook"
              preload="true"
            />
            </a>
        </div>
        {/* )} */}
      </ArticleIconSection>
      <ArticleSubWrapper>
        <ArticleCardHeader>{articleTitle}</ArticleCardHeader>
        {/* <ArticleCardDescription>{dataObj?.attributes?.description}</ArticleCardDescription> */}
        <ArticleCardFooterSection>
          {props.title !== "media" ||
            (apiPath !== "media" && (
              <ArticleLabel>
                {calculateReadingTime(
                  isPillar
                    ? pillarData
                      ? pillarData[0]?.Description?.data?.Description
                      : new Date()
                    : content
                )}{" "}
                Min Read
              </ArticleLabel>
            ))}
          {props.title !== "Blog" ? (
            // <Link to={`/${apiPath}/${slug}`}>
            <Link to={url}>
              <button>
                Read Full{" "}
                <img src={RightArrow} alt="right-arrow" preload="true" />
              </button>
            </Link>
          ) : null}
        </ArticleCardFooterSection>
      </ArticleSubWrapper>
    </ArticleCardWrapper>
  );
}
