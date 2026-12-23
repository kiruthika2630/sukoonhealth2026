import React, { useEffect, useState } from "react";
import LayoutStyle from "../../layouts/layoutStyle";
import BackToTop from "../backToTop";
import { Header, Footer } from "./Navigation";
import Centres from "./Centres";
import { Contact } from "./Contact";
import "./grid.css";
import "./system.css";
import "./home.scss";

export default function SiteLayout({ children, inlineCentres = false, inlineContact = false }) {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 800);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Keep the homepage typography and grid scoped away from legacy page bodies.
  return (
    <LayoutStyle.Container as="div">
      <div className="sk-home site-header">
        <Header />
      </div>
      <div id="content" tabIndex={-1}>
        {children}
      </div>
      <div className="sk-home site-end">
        {!inlineCentres && <Centres />}
        {!inlineContact && <Contact />}
        <Footer />
      </div>
      {showTop && <div className="site-back-top"><BackToTop /></div>}
    </LayoutStyle.Container>
  );
}
