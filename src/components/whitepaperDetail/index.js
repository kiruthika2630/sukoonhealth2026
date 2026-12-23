import React from "react";
import { graphql } from "gatsby";
import OtherLayout from "../../layouts/otherLayout";

import {

  DetailSection,

  DetailContainer,

  BackLink,

  DetailHeader,

  DetailTitle,

  DetailMeta,

  DetailContent,

  CoverColumn,

  CoverImage,

  CoverPlaceholder,

  ContentColumn,

  SectionTitle,

  AbstractContent,

  PdfSection,

  PdfHeader,

  PdfActions,

  PdfButton,

  PdfViewer,

} from "./whitepaperDetailStyle";



function renderText(children = []) {

  return children.map((child, index) => {

    if (child.type === "text") {

      let content = child.text;



      if (child.bold) {

        content = <strong key={index}>{content}</strong>;

      }



      if (child.italic) {

        content = <em key={index}>{content}</em>;

      }



      return <React.Fragment key={index}>{content}</React.Fragment>;

    }



    return null;

  });

}



function renderBlocks(blocks) {

  if (!Array.isArray(blocks)) {

    return null;

  }



  return blocks.map((block, index) => {

    switch (block.type) {

      case "paragraph":

        return <p key={index}>{renderText(block.children)}</p>;



      case "heading": {

        const level = block.level || 2;

        const HeadingTag = `h${Math.min(Math.max(level, 2), 6)}`;



        return (

          <HeadingTag key={index}>

            {renderText(block.children)}

          </HeadingTag>

        );

      }



      case "list": {

        const ListTag = block.format === "ordered" ? "ol" : "ul";



        return (

          <ListTag key={index}>

            {(block.children || []).map((item, itemIndex) => (

              <li key={itemIndex}>{renderText(item.children)}</li>

            ))}

          </ListTag>

        );

      }



      case "quote":

        return (

          <blockquote key={index}>

            {renderText(block.children)}

          </blockquote>

        );



      default:

        return null;

    }

  });

}



export default function WhitepaperDetail({ data }) {

  const whitepaper = data?.strapiWhitepaper || {};

  const {

    title,

    authors,

    abstract,

    cover_image,

    pdf_file,

    published_date,

    journal,

    doi,

  } = whitepaper;



  const formattedDate = published_date

    ? new Date(published_date).toLocaleDateString("en-IN", {

        day: "numeric",

        month: "long",

        year: "numeric",

      })

    : "";



  return (

    <OtherLayout>

      <DetailSection>

        <DetailContainer>

          <BackLink to="/whitepapers/">← Back to Whitepapers</BackLink>



          <DetailHeader>

            <DetailTitle>{title}</DetailTitle>



            <DetailMeta>

              {authors && <div><strong>Authors:</strong> {authors}</div>}

              {journal && <div><strong>Journal:</strong> {journal}</div>}

              {formattedDate && (

                <div><strong>Published:</strong> {formattedDate}</div>

              )}

              {doi && <div><strong>DOI:</strong> {doi}</div>}

            </DetailMeta>

          </DetailHeader>



          <DetailContent>

            <CoverColumn>

              {cover_image?.url ? (

                <CoverImage

                  src={cover_image.url}

                  alt={title || "Sukoon Health whitepaper"}

                />

              ) : (

                <CoverPlaceholder>

                  <span>Sukoon Health</span>

                  <strong>Whitepaper</strong>

                </CoverPlaceholder>

              )}

            </CoverColumn>



            <ContentColumn>

              <SectionTitle>Abstract</SectionTitle>



              <AbstractContent>

                {renderBlocks(abstract)}

              </AbstractContent>

            </ContentColumn>

          </DetailContent>



          {pdf_file?.url && (

            <PdfSection>

              <PdfHeader>

                <SectionTitle>Read the Whitepaper</SectionTitle>



                <PdfActions>

                  <PdfButton

                    href={pdf_file.url}

                    target="_blank"

                    rel="noopener noreferrer"

                  >

                    View PDF

                  </PdfButton>



                  <PdfButton

                    href={pdf_file.url}

                    target="_blank"

                    rel="noopener noreferrer"

                  >

                    Download PDF

                  </PdfButton>

                </PdfActions>

              </PdfHeader>



              <PdfViewer

                src={pdf_file.url}

                title={`${title || "Whitepaper"} PDF`}

              />

            </PdfSection>

          )}

        </DetailContainer>

      </DetailSection>

    </OtherLayout>

  );

}
export const whitepaperDetailQuery = graphql`

  query WhitepaperDetailQuery($slug: String!) {

    strapiWhitepaper(slug: { eq: $slug }) {

      id

      title

      slug

      short_description

      abstract {
        type
        children {
          text
          type
        }
      }

      authors

      published_date

      journal

      doi

      featured

      rank

      meta_title

      meta_description

      cover_image {

        url

      }

      pdf_file {

        url

      }

    }

  }

`;



export const Head = ({ data }) => {

  const whitepaper = data?.strapiWhitepaper;



  const title =

    whitepaper?.meta_title ||

    whitepaper?.title ||

    "Whitepaper | Sukoon Health";



  const description =

    whitepaper?.meta_description ||

    whitepaper?.short_description ||

    "Research and insights from Sukoon Health.";



  return (

    <>

      <title>{title}</title>

      <meta name="description" content={description} />

    </>

  );

};
