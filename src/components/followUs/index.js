import React from "react";

import Tabs from "../tabs";
import { FollowTitle, FollowContainer } from "./followUsStyle";
import FollowUsCard from "./followUscard";
function FollowUs() {
  const [tabsArray] = React.useState([
    {
      name: "Instagram",
      id: "Instagram",
    },
    {
      name: "Facebook",
      id: "Facebook",
    },
    {
      name: "Twitter",
      id: "Twitter",
    },
    {
      name: "LinkedIn",
      id: "LinkedIn",
    },
  ]);
  const TeamHandletab = React.useCallback((tabId) => {
    return tabId;
  });
  return (
    <FollowContainer>
      <FollowTitle>Follow us on </FollowTitle>
      <Tabs
        tabsArray={tabsArray}
        showButton={false}
        initialActivetab="Instagram"
        gettabId={TeamHandletab}
      />
      <FollowUsCard />
    </FollowContainer>
  );
}

export default FollowUs;
