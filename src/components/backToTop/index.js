import React from "react";
import styled from "styled-components";
import CloudinaryImage from "../CloudinaryImage";
const BACKtoTopWrapper = styled.div`
  position: fixed;
  bottom: 60px;
  right: 80px;
  z-index: 10;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
  cursor: pointer;
  border-radius: 50%;

  @media (max-width: 768px) {
    right: 20px;
  }
  @media (max-width: 430px) {
    bottom: 100px;
    box-shadow: none;
  }
`;

const ContainerWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 1rem;
  background: white;
  border-radius: 50%;
  img {
    height: 40px;
    width: 40px;
    display: block;
  }
  p {
    font-family: "Accanthis-Regular";
    font-style: normal;
    font-weight: 500;
    font-size: 18px;
  }

  @media (max-width: 768px) {
    padding: 10px;

    img {
      height: 20px;
      width: 20px;
    }
    p {
      font-size: 16px;
    }
  }

  @media (max-width: 430px) {
    display: none;
  }
`;
const WhatsAppIconContainer = styled.div`
  display: none;

  @media (max-width: 430px) {
    display: block;
  }
`;
function BackToTop() {
  const isBrowser = typeof window !== "undefined";
  const [behavior] = React.useState("smooth");
  const [top] = React.useState(0);
  const properties = { behavior, top };
  const topFun = React.useCallback(() =>
    isBrowser ? window.scroll(properties) : ""
  );
  return (
    <BACKtoTopWrapper>
      <ContainerWrapper onClick={topFun}>
        <CloudinaryImage src="../../images/backtotop.png" alt="top" />
      </ContainerWrapper>
      <WhatsAppIconContainer>
        <a
          href="https://api.whatsapp.com/send?phone=8448156500"
          target="_blank"
          rel="nofollow"
        >
          <CloudinaryImage
            src="../../newDesignImages/homepage/whatsapp_icon.svg"
            alt="whatsapp"
          />
        </a>
      </WhatsAppIconContainer>
    </BACKtoTopWrapper>
  );
}

export default BackToTop;
