import React from "react";

import { graphql } from "gatsby";

import OtherLayout from "../../layouts/otherLayout";

import Whitepapers from "../../components/whitepapers";



export default function WhitepapersPage({ data }) {

  const whitepapers = data?.allStrapiWhitepaper?.nodes || [];



  return (

    <OtherLayout>

      <Whitepapers whitepapers={whitepapers} />

    </OtherLayout>

  );

}



export const Head = () => (

  <>

    <title>Whitepapers | Sukoon Health</title>

    <meta

      name="description"

      content="Explore research, evidence and perspectives from Sukoon Health on mental health, well-being and healthcare."

    />

  </>

);



export const whitepapersPageQuery = graphql`

  query WhitepapersPageQuery {

    allStrapiWhitepaper(

      sort: { published_date: DESC }

    ) {

      nodes {

        id

        title

        slug

        short_description

        authors

        published_date

        featured

        rank

        cover_image {

          url

        }

        pdf_file {

          url

        }

      }

    }

  }

`;
