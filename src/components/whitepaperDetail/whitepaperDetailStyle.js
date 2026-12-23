import styled from "styled-components";

import { Link } from "gatsby";



export const DetailSection = styled.section`

  background: #ffffff;

  padding: 50px 20px 80px;



  @media (max-width: 700px) {

    padding: 35px 16px 60px;

  }

`;



export const DetailContainer = styled.div`

  max-width: 1200px;

  margin: 0 auto;

`;



export const BackLink = styled(Link)`

  display: inline-block;

  font-family: "Lato-Bold";

  font-size: 16px;

  color: #13443e;

  text-decoration: none;

  margin-bottom: 30px;

`;



export const DetailHeader = styled.div`

  max-width: 900px;

  margin-bottom: 40px;

`;



export const DetailTitle = styled.h1`

  font-family: "Lato-Bold";

  font-size: 42px;

  line-height: 1.25;

  color: #313131;

  margin: 0 0 20px;



  @media (max-width: 700px) {

    font-size: 30px;

  }

`;



export const DetailMeta = styled.div`

  font-family: "Lato-Regular";

  font-size: 16px;

  line-height: 26px;

  color: #6e6e6e;



  strong {

    color: #313131;

  }

`;



export const DetailContent = styled.div`

  display: grid;

  grid-template-columns: minmax(240px, 340px) 1fr;

  gap: 50px;

  align-items: start;

  margin-bottom: 60px;



  @media (max-width: 800px) {

    grid-template-columns: 1fr;

    gap: 30px;

  }

`;



export const CoverColumn = styled.div`

  width: 100%;

`;



export const CoverImage = styled.img`

  width: 100%;

  display: block;

  border-radius: 8px;

  box-shadow: 0 0 7px 1px rgba(0, 0, 0, 0.08);

`;



export const CoverPlaceholder = styled.div`

  min-height: 430px;

  border-radius: 8px;

  background: #f2f6f5;

  display: flex;

  flex-direction: column;

  justify-content: center;

  align-items: center;

  color: #13443e;

  text-align: center;



  span {

    font-family: "Lato-Regular";

    font-size: 18px;

    margin-bottom: 10px;

  }



  strong {

    font-family: "Lato-Bold";

    font-size: 32px;

  }



  @media (max-width: 800px) {

    min-height: 300px;

  }

`;



export const ContentColumn = styled.div`

  min-width: 0;

`;



export const SectionTitle = styled.h2`

  font-family: "Lato-Bold";

  font-size: 28px;

  line-height: 36px;

  color: #313131;

  margin: 0 0 18px;

`;



export const AbstractContent = styled.div`

  font-family: "Lato-Regular";

  font-size: 17px;

  line-height: 29px;

  color: #4f4f4f;



  p {

    margin: 0 0 18px;

  }



  h2,

  h3,

  h4,

  h5,

  h6 {

    font-family: "Lato-Bold";

    color: #313131;

    margin: 28px 0 12px;

  }



  ul,

  ol {

    padding-left: 24px;

    margin-bottom: 18px;

  }



  li {

    margin-bottom: 8px;

  }



  blockquote {

    border-left: 4px solid #13443e;

    margin: 24px 0;

    padding: 10px 0 10px 20px;

  }

`;



export const PdfSection = styled.section`

  border-top: 1px solid #e8e8e8;

  padding-top: 40px;

`;



export const PdfHeader = styled.div`

  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 20px;

  margin-bottom: 22px;



  ${SectionTitle} {

    margin-bottom: 0;

  }



  @media (max-width: 700px) {

    align-items: flex-start;

    flex-direction: column;

  }

`;



export const PdfActions = styled.div`

  display: flex;

  gap: 12px;

  flex-wrap: wrap;

`;



export const PdfButton = styled.a`

  display: inline-block;

  background: #13443e;

  color: #ffffff;

  font-family: "Lato-Bold";

  font-size: 15px;

  text-decoration: none;

  padding: 12px 20px;

  border-radius: 5px;

`;



export const PdfViewer = styled.iframe`

  width: 100%;

  height: 750px;

  border: 1px solid #e0e0e0;

  border-radius: 8px;



  @media (max-width: 700px) {

    height: 520px;

  }

`;
