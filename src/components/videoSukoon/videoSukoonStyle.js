import styled from "styled-components";
import FlowerBg from "../../images/facilities/videoSection_flowerBg.svg";

const VideoMainContainer = styled.section`
  display: flex;
  justify-content: center;
  margin: ${(props) =>
    props.title === "Chhatarpur" ? "2.5rem 0 0.75rem" : "2.5rem 0"};
  position: relative;
  @media (max-width: 1199px) and (min-width: 992px) {
    margin: 3.5rem 0 2rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    margin: 3.5rem 0 2rem;
  }
  @media (max-width: 768px) {
    margin: 0.75rem 0;
  }
`;
const VideoContainer = styled.iframe`
  width: 100%;
  max-width: 900px;
  height: 500px;
  border: none;
  border-radius: 12px;
  position: relative;
  z-index: 2;
  pointer-events: auto;
  background: transparent;
  @media (max-width: 992px) {
    max-width: 100%;
  }
  @media (max-width: 768px) {
    height: 188px;
  }
  @media (max-width: 350px) {
    width: 100%;
    height: auto;
  }
`;
const VideoMainWrapper = styled.div`
  padding: ${(props) =>
    props.title === "Chhatarpur"
      ? "0rem 5rem 1rem"
      : props.title === "Delhi"
      ? "0rem 5rem"
      : "1rem 5rem 0rem"};
  background: url(${FlowerBg}) no-repeat;
  background-position: top right;
  @media (max-width: 1199px) and (min-width: 992px) {
    padding: 1rem 3rem 1rem;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    padding: ${(props) =>
      props.title === "Chhatarpur" ? "1rem 3rem 0rem" : "1rem 3rem 1rem"};
  }
  @media (max-width: 768px) {
    padding: 0 1rem;
    background-size: 85px;
    background: unset;
    position: relative;
    background-position: 270px 20px;
  }
`;
export { VideoMainContainer, VideoContainer, VideoMainWrapper };
