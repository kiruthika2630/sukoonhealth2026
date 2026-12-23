import React from "react";

import {
  TestimonialAuthorName,
  TestimonialCardDescription,
  TestimonialCardWrapper,
} from "./testimonialCardStyle";
import QuoteIcon from "../../images/homePage/quote.png";

export default function TestimonialCard({ paragraph, hint }) {
  const [responseDataObj] = React.useState({
    para: paragraph,
    author: hint,
  });
  return (
    <TestimonialCardWrapper>
      <img src={QuoteIcon} alt="Quote" />
      <TestimonialCardDescription>
        {responseDataObj.para}
      </TestimonialCardDescription>
      <TestimonialAuthorName>
        <svg
          width="11"
          height="4"
          viewBox="0 0 11 4"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 2H11" stroke="#13443e" strokeWidth="3" />
        </svg>
        <span>{responseDataObj.author}</span>
      </TestimonialAuthorName>
    </TestimonialCardWrapper>
  );
}
