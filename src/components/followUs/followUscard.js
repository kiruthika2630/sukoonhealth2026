import React from "react";

import { FollowCard, FollowCardUnique } from "./followUsStyle";
function FollowUscard() {
  const [text] = React.useState("Follow Us");
  return (
    <FollowCard>
      <FollowCardUnique>{text}</FollowCardUnique>
      <FollowCardUnique></FollowCardUnique>
      <FollowCardUnique></FollowCardUnique>
    </FollowCard>
  );
}

export default FollowUscard;
