import React from "react";

import FacilitiesStyle from "./facilitiesStyle";
import { facilitiesData } from "./facilitiesData";
import { OutlineLargeButton } from "../button";
import { Link } from "gatsby";

function Facilities() {
  const [ArrData] = React.useState(facilitiesData);
  return (
    <>
      {ArrData.map((x, index) => {
        return (
          <FacilitiesStyle.FacilitiesContainer
            bg={x.imagePath}
            key={x.title}
            propsMargin={x.propMargin}
          >
            <FacilitiesStyle.FacilitiesImage src={x.imagePath} />
            <FacilitiesStyle.FacilitiesWrapper
              isEven={(index + 1) % 2 === 0 ? true : false}
            >
              <FacilitiesStyle.FacilitiesTextWrapper>
                <FacilitiesStyle.InternationalHeader>
                  {x.title}
                </FacilitiesStyle.InternationalHeader>{" "}
                <FacilitiesStyle.InternationalSpanText>
                  {x.subtitle}
                </FacilitiesStyle.InternationalSpanText>
                {/* <br /> */}
                <FacilitiesStyle.InternationalParagraph facilitiesCard>
                  {x.description}
                </FacilitiesStyle.InternationalParagraph>
                <Link to={x.urlPath}>
                  <OutlineLargeButton
                    id="facilities"
                    className="facilities"
                    name="Read More"
                  />
                </Link>
              </FacilitiesStyle.FacilitiesTextWrapper>
            </FacilitiesStyle.FacilitiesWrapper>
          </FacilitiesStyle.FacilitiesContainer>
        );
      })}
    </>
  );
}

export default Facilities;
