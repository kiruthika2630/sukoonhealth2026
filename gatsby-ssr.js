// eslint-disable-next-line no-unused-vars
import React from "react";

export const onRenderBody = ({ setHeadComponents, setPreBodyComponents }) => {
  setHeadComponents([
    <link key="google-fonts" rel="preconnect" href="https://fonts.googleapis.com" />,
    <link
      key="google-fonts-assets"
      rel="preconnect"
      href="https://fonts.gstatic.com"
      crossOrigin="anonymous"
    />,
    <link
      key="figtree-variable"
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Figtree:wght@300..900&display=swap"
    />,
  ]);
 if (process.env.NODE_ENV !== "development") setPreBodyComponents([
    <noscript
      key="gtm-iframe"
      dangerouslySetInnerHTML={{
        __html: `
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-WTXZLJ8" 
            height="0" 
            width="0" 
            style="display: none; visibility: hidden" 
            aria-hidden="true" 
            loading="lazy"
          ></iframe>
        `,
      }}
    />,
  ]);
};

