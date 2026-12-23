// eslint-disable-next-line no-unused-vars
import React from "react";
import {
  VideoMainContainer,
  VideoContainer,
  VideoMainWrapper,
} from "./videoSukoonStyle";
import { TitleContainer } from "../../newDesignComponents/experts/style";
import Title from "../../newDesignComponents/title";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";
import { StaticImage } from "gatsby-plugin-image";

export default function VideoSukoon(props) {
  const { title, link, ytTitle, ytSubTitle } = props;

  const sanitizedLink = React.useMemo(() => {
    if (!link || typeof link !== "string") return "";
    
    // First try regex-based extraction
    const regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/;
    let match = link.match(regex);
    let videoId = match ? match[1] : null;
    
    // If regex didn't work, try URL parsing
    if (!videoId) {
      try {
        const url = new URL(link);
        
        if (url.hostname.includes("youtu.be")) {
          videoId = url.pathname.replace("/", "").split("?")[0].split("&")[0];
        } else if (url.pathname.includes("/embed/")) {
          videoId = url.pathname.split("/embed/")[1].split("?")[0].split("&")[0];
        } else if (url.hostname.includes("youtube.com")) {
          videoId = url.searchParams.get("v") || "";
        }
      } catch (error) {
        console.error("Error parsing YouTube URL:", error);
        return "";
      }
    }
    
    // Validate video ID (YouTube video IDs are always 11 characters)
    if (!videoId || videoId.length !== 11 || !/^[\w-]{11}$/.test(videoId)) {
      console.error("Invalid YouTube video ID:", videoId);
      return "";
    }
    
    // Use nocookie domain with proper parameters
    return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
  }, [link]);
  

  return (
    <VideoMainWrapper id="virtual-tour" title={title}>
      <MaxWidthContainer>
        <StaticImage
          className="flower-bg-img"
          alt="flower-bg"
          src="../../images/facilities/videoSection_flowerBg.webp"
        />
        <TitleContainer fullWidth>
          <Title
            headerColor="#272727"
            title={ytTitle}
            subTitle={ytSubTitle}
            mobResponsiveFont="24px"
          />
        </TitleContainer>{" "}
        <VideoMainContainer title={title}>
          <VideoContainer 
           src={sanitizedLink}
           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
           allowFullScreen
           referrerPolicy="strict-origin-when-cross-origin"
           loading="lazy"
           title="YouTube video player"
          ></VideoContainer>
        </VideoMainContainer>{" "}
      </MaxWidthContainer>
    </VideoMainWrapper>
  );
}
