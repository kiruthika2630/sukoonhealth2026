import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
} from "react-accessible-accordion";
import "react-accessible-accordion/dist/fancy-example.css";
import {
  FaqAccordionSection,
  StyledAccordionItemPanel,
  ViewMoreSection,
  AccordionWrapper,
  AccordionSectionWrapper,
  FaqContain,
} from "./faqStyle";
import { PrimaryLargeButton } from "../button";
import { Link } from "gatsby-link";
import HtmlContent from "../HtmlContent";

const formatMarkdown = (text = "") =>
  text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/__(.+?)__/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/_(.+?)_/g, "<em>$1</em>");

function FaqAccordion({
  dataArray,
  newHomepage,
  disorderPage,
  embedInParent,
}) {
  const [accordionButton] = React.useState({
    display: "flex",
    backgroundColor: "#fff",
    width: "auto",
    alignItems: "center",
    justifyContent: "space-between",
  });
  return (
    <AccordionSectionWrapper>
      <AccordionWrapper
        newHomepage={newHomepage}
        $embedInParent={embedInParent}
      >
        <FaqAccordionSection
          newHomepage={newHomepage}
          $embedInParent={embedInParent}
        >
          <Accordion allowZeroExpanded allowMultipleExpanded>
            {dataArray?.length > 0 &&
              dataArray.map((x, index) => {
                const limitToFive = !disorderPage;
                if (limitToFive && index + 1 > 5) {
                  return "";
                }
                  return (
                    <FaqContain
                      key={x?.attributes?.title}
                    bottomLine={limitToFive && index + 1 === 5}
                    >
                      <AccordionItem uuid={index}>
                        <AccordionItemHeading>
                          <AccordionItemButton style={accordionButton}>
                            {x?.attributes?.title}
                          </AccordionItemButton>
                        </AccordionItemHeading>
                        <StyledAccordionItemPanel newHomepage={newHomepage}>
                          <HtmlContent
                            content={formatMarkdown(
                              (x?.attributes?.answer || "").replace(
                                /<br\/?>/g,
                                ""
                              )
                            )}
                          />
                        </StyledAccordionItemPanel>
                      </AccordionItem>
                    </FaqContain>
                  );
              })}
          </Accordion>
        </FaqAccordionSection>
        {newHomepage ? (
          ""
        ) : (
          <ViewMoreSection>
            <div>
              <Link to="/faqs">
                <PrimaryLargeButton
                  name="View more"
                  id="viewNow"
                  className="viewNow"
                />
              </Link>
            </div>
          </ViewMoreSection>
        )}
      </AccordionWrapper>
    </AccordionSectionWrapper>
  );
}

export default FaqAccordion;
