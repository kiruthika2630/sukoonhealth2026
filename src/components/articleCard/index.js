import React from "react";
import { Link } from "gatsby";

import {
  ArticleCardDescription,
  ArticleCardFooterSection,
  ArticleCardHeader,
  ArticleCardWrapper,
  ArticleIconSection,
  ArticleImageWrapper,
  ArticleLabel,
  ArticleSubWrapper,
  PlayBtnWrapper,
} from "./articleCardStyle";
import Article from "../../images/header/moreMenu.png";
import RightArrow from "../../images/homePage/blog-right-arrow.svg";
import FB from "../../images/mediaDetail/fb.svg";
import Instagram from "../../images/mediaDetail/instagram.svg";
import PlayBtn from "../../newDesignImages/blog/play_button.png";
export default function ArticleCard({
  dataObj,
  mediaContent,
  apiPath,
  title,
  paginatedSecondSection,
}) {
  const [imageAltName] = React.useState("article post");
  // function calculateReadingTime(description, wordsPerMinute = 200) {
  //   if (!description) {
  //     return 0;
  //   }
  //   // Count the number of words in the description
  //   const wordCount = description.length;

  //   // Calculate reading time in minutes
  //   const readingTimeMinutes = Math.ceil(wordCount / wordsPerMinute);

  //   return readingTimeMinutes;
  // }

  // function calculateDaysAgo(dateString) {
  //   const currentDate = new Date();
  //   const providedDate = new Date(dateString);

  //   // Calculate the difference in milliseconds
  //   const timeDifference = currentDate - providedDate;

  //   // Calculate the difference in days
  //   const daysDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

  //   // Determine the appropriate message based on the difference
  //   if (daysDifference === 0) {
  //     return "Today";
  //   } else if (daysDifference === 1) {
  //     return "1 day ago";
  //   } else {
  //     return `${daysDifference} days ago`;
  //   }
  // }
  const getYoutubeVideoId = (url) => {
    const regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null; // Return the video ID if matched, otherwise null
  };
  return (
    <ArticleCardWrapper>
      <ArticleImageWrapper>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={title === "media" ? dataObj?.url : `/${apiPath}`}
        >
          <img
            alt={imageAltName}
            src={
              dataObj?.youtube_url
                ? `https://img.youtube.com/vi/${getYoutubeVideoId(
                    dataObj.youtube_url
                  )}/hqdefault.jpg`
                : dataObj?.image && dataObj?.image?.data !== null
                ? dataObj?.image?.url
                : Article
            }
          />
        </a>
        {title === "media" ? null : (
          <>
            {dataObj?.youtube_url !== null ? (
              <Link to={title === "media" ? dataObj?.url : `/${apiPath}`}>
                <PlayBtnWrapper src={PlayBtn} alt="play-btn" />
              </Link>
            ) : null}
          </>
        )}
      </ArticleImageWrapper>
      <ArticleIconSection>
        {/* <ArticleLabel>
          {dataObj?.createdAt ? `${calculateDaysAgo(dataObj?.createdAt)}` : ""}{" "}
        </ArticleLabel> */}
        {mediaContent && (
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
        )}
      </ArticleIconSection>
      <ArticleSubWrapper>
        <ArticleCardHeader>{dataObj?.title}</ArticleCardHeader>
        <ArticleCardDescription>{dataObj?.description}</ArticleCardDescription>
        <ArticleCardFooterSection>
          {/* {title !== "media" ||
            (apiPath !== "media" && (
              <ArticleLabel>
                {calculateReadingTime(
                  dataObj.isPillar
                    ? dataObj.pillar
                      ? dataObj?.pillar[0].Description.data.Description
                      : new Date()
                    : dataObj?.content.data.content
                )}{" "}
                Min Read
              </ArticleLabel>
            ))} */}
          {/* 
          {paginatedSecondSection ? (
            <ArticleLabel>Min Read</ArticleLabel>
          ) : null} */}

          <a
            target="_blank"
            rel="noopener noreferrer"
            href={title === "media" ? dataObj?.url : `/${apiPath}`}
          >
            {/* <Link to={dataObj?.url}> */}
            <button>
              {dataObj?.youtube_url ? "Watch Full Video" : "Read Full"}{" "}
              <img src={RightArrow} alt="right-arrow" preload="true" />
            </button>
          </a>
        </ArticleCardFooterSection>
      </ArticleSubWrapper>
    </ArticleCardWrapper>
  );
}
