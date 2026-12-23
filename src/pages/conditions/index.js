import React, { useEffect } from "react";
import { navigate } from "gatsby";

/** Legacy route: /conditions/ permanently redirects to /disorders/ (see gatsby-node.js). */
export default function ConditionsToDisordersRedirect() {
  useEffect(() => {
    navigate("/disorders/", { replace: true });
  }, []);

  return null;
}
