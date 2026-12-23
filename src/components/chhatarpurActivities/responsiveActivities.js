import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
} from "react-accessible-accordion";
import {
    AccordionInnerContent,
  ActivitiesAccordion,
  ActivitiesAccordionItemPanel,
} from "./chhatarpurActivitiesStyle";

export default function ResponsiveActivities({ dataArray }) {
  const [accordionButton] = React.useState({
    display: "flex",
    backgroundColor: "#fff",
    width: "auto",
    lineHeight: "22px",
  });
  return (
    <ActivitiesAccordion>
      {" "}
      <Accordion allowZeroExpanded allowMultipleExpanded>
        {dataArray.map((x, index) => {
          return (
            <div key={x.title} bottomLine={index + 1 === 4}>
              <AccordionItem uuid={index}>
                <AccordionItemHeading>
                  <AccordionItemButton style={accordionButton}>
                    {x.title}
                  </AccordionItemButton>
                </AccordionItemHeading>
                <ActivitiesAccordionItemPanel>
                  <AccordionInnerContent>
                    <img src={x.responsiveUrl} alt="activities" preload="true"/>
                  </AccordionInnerContent>
                </ActivitiesAccordionItemPanel>
              </AccordionItem>
            </div>
          );
        })}
      </Accordion>
    </ActivitiesAccordion>
  );
}
