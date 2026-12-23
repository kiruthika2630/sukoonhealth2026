import React from "react";
import { graphql, useStaticQuery } from "gatsby";
import { Experts } from "./Collections";

export function useAllExperts() {
  const { members, groups } = useStaticQuery(graphql`
    query AllSukoonExperts {
      members: allStrapiTeamMember(sort: { rank: ASC }) {
        nodes {
          id
          rank
          strapi_id
          locations { Slug }
          title
          profile { url }
          experience
          qualification
          designation
          specialisation
          bio
          url
          book_appoinment
          multidisciplinary_team { Slug }
        }
      }
      groups: allStrapiMultidisciplinaryTeam(sort: { strapi_id: ASC }) {
        nodes { Slug Team }
      }
    }
  `);
  return { members: members.nodes, groups: groups.nodes };
}

export default function AllExperts(props) {
  const data = useAllExperts();
  return <Experts {...props} {...data} />;
}
