import React from "react";
import MediaHeader from "./mediaHeader";
import MediaMainFilter from "./mediaMainFilter";
import "../disordersLanding/landing.scss";
import "./media.scss";

export default function MediaPageComponent() {
  return (
    <div className="sk-home media-landing">
      <main>
        <MediaHeader />
        <MediaMainFilter />
      </main>
    </div>
  );
}