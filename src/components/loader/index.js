import React from "react";
import "./spinner.css";

export default function LoadingSpinner() {
  const [loaderSpin] = React.useState(true);
  return (
    <div className="spinner" aria-busy={loaderSpin}>
      <span className="bubble1"></span>
      <span className="bubble2"></span>
      <span className="bubble3"></span>
    </div>
  );
}
