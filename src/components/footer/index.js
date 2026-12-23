// eslint-disable-next-line no-unused-vars
import React from "react";
import FooterContent from "./footerData";
import FooterStyle from "./footerStyle";
function Footer() {
  return (
    <div>
      <FooterStyle.FooterMargin>
        <FooterContent />
      </FooterStyle.FooterMargin>
    </div>
  );
}

export default Footer;
