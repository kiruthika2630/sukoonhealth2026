import React, { useMemo } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
} from "react-accessible-accordion";
import "react-accessible-accordion/dist/fancy-example.css";
import {
  DetailAccordionItemPanel,
  DetailAccordionSection,
  DetailAccordionWrapper,
  FaqinvisibleLine,
  FaqMinHeight,
} from "./faqDetailStyle";
import HtmlContent from "../HtmlContent";

function enhanceFaqAnswerHtml(answer) {
  if (!answer || typeof document === "undefined") {
    return answer || "";
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(answer, "text/html");
  const paragraphs = doc.getElementsByTagName("p");
  for (let i = 0; i < paragraphs.length; i++) {
    const paragraph = paragraphs[i];
    if (paragraph.textContent.includes("?")) {
      const childNodes = paragraph.childNodes;
      let classAdded = false;

      for (let j = 0; j < childNodes.length; j++) {
        const node = childNodes[j];
        if (
          node.nodeType === Node.ELEMENT_NODE &&
          node.textContent.includes("?")
        ) {
          node.classList.add("faq-question");
          classAdded = true;
        }
      }
      if (!classAdded) {
        paragraph.classList.add("faq-question");
      }
    }
  }

  return Array.from(paragraphs)
    .map((paragraph) => paragraph.outerHTML)
    .join("");
}

function FaqDetailAccordion({ dataArray, expandAccordion }) {
  const [accordionButton] = React.useState({
    display: "flex",
    backgroundColor: "#fff",
    width: "auto",
    padding: "30px 18px",
    lineHeight: "22px",
    justifyContent: "space-between",
    alignItems: "center",
  });
  const preExpanded = expandAccordion ? [0] : [];

  // Prefer raw CMS HTML so answers are present in SSR. Optionally enhance
  // after hydration when DOMParser is available (class names only).
  const [answers, setAnswers] = React.useState(() =>
    (dataArray || []).map((x) => x?.answer || x?.attributes?.answer || "")
  );

  React.useEffect(() => {
    setAnswers(
      (dataArray || []).map((x) =>
        enhanceFaqAnswerHtml(x?.answer || x?.attributes?.answer || "")
      )
    );
  }, [dataArray]);

  const items = useMemo(() => dataArray || [], [dataArray]);

  return (
    <FaqMinHeight>
      <DetailAccordionWrapper>
        <DetailAccordionSection>
          <Accordion
            allowZeroExpanded
            allowMultipleExpanded
            preExpanded={preExpanded}
          >
            {items.length > 0 &&
              items.map((x, index) => (
                <div key={x?.id || x?.documentId || index}>
                  <AccordionItem uuid={index}>
                    <AccordionItemHeading>
                      <AccordionItemButton style={accordionButton}>
                        <p> {x?.title || x?.attributes?.title}</p>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <DetailAccordionItemPanel>
                      <HtmlContent content={answers[index] || ""} />
                      <FaqinvisibleLine />
                    </DetailAccordionItemPanel>
                  </AccordionItem>
                </div>
              ))}
          </Accordion>
        </DetailAccordionSection>
      </DetailAccordionWrapper>
    </FaqMinHeight>
  );
}

export default FaqDetailAccordion;
