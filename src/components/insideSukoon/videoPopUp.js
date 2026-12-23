import React from "react";
import { VideoMainContainer, VideoContainer } from "./insideSukoonStyle";

export default function VideoPopUp() {
  const [link] = React.useState("https://www.youtube.com/embed/s7xnxvQS_SE");
  return (
    <VideoMainContainer>
      <VideoContainer 
        src={link}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        title="YouTube video player"
        frameBorder="0"
        referrerPolicy="strict-origin-when-cross-origin"
      ></VideoContainer>
    </VideoMainContainer>
  );
}
