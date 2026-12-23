import React from "react";
import {
  FacilitiesServicesContainer,
  FacilitiesHeaderWrapper,
  FacilitiesServiceListTitle,
  FacilitiesListItemsWrapper,
  FacilitiesItemDot,
  FacilitiesItem,
  FacilitiesListContainer,
  SubFacilitiesWrapper,
  SubListWrapper,
  FacilitiesContentWrapper,
  SubListFacilitiesWrapper,
  FacilitiesSideMenuWrapper,
  FacilitiesNestedWrapper,
  FacilitiesNestedSubWrapper,
  FacilitiesMainContainer,
  FacilitiesServiceListWrapper,
  FacilitiesWebTabWrapper,
  FacilitiesRespTabWrapper,
} from "./facilitiesServiceStyle";
import FacilitiesDot from "../../images/facilities/facilities-list-dot.svg";
import Title from "../../newDesignComponents/title";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";

function FacilitiesServices(props) {
  const [title] = React.useState("Services");
  const [selectedItem, setSelectedItem] = React.useState(null);
  const itemRefs = React.useRef({});

  const { facilitieslist, serviceHeader, pageTitle } = props;

  React.useEffect(() => {
    if (facilitieslist.length > 0 && selectedItem === null) {
      setSelectedItem(facilitieslist[0].title);
    }
  }, [facilitieslist, selectedItem]);

  // React.useEffect(() => {
  //   if (selectedItem && itemRefs.current[selectedItem]) {
  //     // Using a timeout to ensure the DOM is fully updated before scrolling
  //     setTimeout(() => {
  //       itemRefs.current[selectedItem].scrollIntoView({
  //         behavior: "smooth",
  //         block: "nearest",
  //         inline: "nearest",
  //       });
  //     }, 100);
  //   }
  // }, [selectedItem]);

  const reorderFacilitiesList = (list, selected) => {
    const selectedItem = list.find((item) => item.title === selected);
    const otherItems = list.filter((item) => item.title !== selected);
    return [selectedItem, ...otherItems];
  };

  const reorderedList = selectedItem
    ? reorderFacilitiesList(facilitieslist, selectedItem)
    : facilitieslist;

  return (
    <FacilitiesMainContainer>
      <FacilitiesServicesContainer pageTitle={pageTitle} service>
        <MaxWidthContainer>
          {!["Bengaluru", "Hyderabad"].includes(pageTitle) && <FacilitiesHeaderWrapper>
            <Title
              headerColor="#272727"
              title={pageTitle === "Gurgaon" ? "Explore our State-of-the-Art Psychiatric Facility" : title}
              subTitle={pageTitle === "Gurgaon" ? undefined : serviceHeader}
              mobResponsiveFont="24px"
            />
            {pageTitle === "Gurgaon" && <><h3 style={{ margin: "12px 0" }}>An Environment Built for Comfortable Recovery</h3><Title subTitle={serviceHeader} /></>}
          </FacilitiesHeaderWrapper>}
          <SubFacilitiesWrapper pageTitle={pageTitle}>
            <FacilitiesWebTabWrapper>
              {pageTitle === "Delhi" ? null : (
                <FacilitiesServiceListWrapper pageTitle={pageTitle}>
                  {facilitieslist.map((x) => (
                    <FacilitiesSideMenuWrapper key={x.title}>
                      <FacilitiesListContainer>
                        <FacilitiesServiceListTitle
                          ref={(el) => (itemRefs.current[x.title] = el)}
                          onClick={() => setSelectedItem(x.title)}
                          isSelected={selectedItem === x.title}
                        >
                          {x.title}
                        </FacilitiesServiceListTitle>
                      </FacilitiesListContainer>
                    </FacilitiesSideMenuWrapper>
                  ))}
                </FacilitiesServiceListWrapper>
              )}
            </FacilitiesWebTabWrapper>
            <FacilitiesRespTabWrapper>
              {pageTitle === "Delhi" ? null : (
                <FacilitiesServiceListWrapper pageTitle={pageTitle}>
                  {reorderedList &&
                    reorderedList.map((x) => (
                      <FacilitiesSideMenuWrapper key={x.title}>
                        <FacilitiesListContainer>
                          <FacilitiesServiceListTitle
                            ref={(el) => (itemRefs.current[x.title] = el)}
                            onClick={() => setSelectedItem(x.title)}
                            isSelected={selectedItem === x.title}
                          >
                            {x.title}
                          </FacilitiesServiceListTitle>
                        </FacilitiesListContainer>
                      </FacilitiesSideMenuWrapper>
                    ))}
                </FacilitiesServiceListWrapper>
              )}
            </FacilitiesRespTabWrapper>
            {pageTitle === "Delhi" ? (
              <div>
                {facilitieslist.map((x) => (
                  <SubListWrapper pageTitle={pageTitle} key={x.title}>
                    <div>
                      <h5>{x.title}</h5>
                    </div>
                    <FacilitiesContentWrapper>
                      <FacilitiesNestedWrapper>
                        {x.nestedItem.map((y) => (
                          <FacilitiesListItemsWrapper key={y.name}>
                            <FacilitiesItemDot src={FacilitiesDot} />
                            <FacilitiesItem>{y.name}</FacilitiesItem>
                          </FacilitiesListItemsWrapper>
                        ))}
                      </FacilitiesNestedWrapper>
                      {x.secondNestedItem && (
                        <FacilitiesNestedSubWrapper>
                          {x.secondNestedItem.map((z) => (
                            <SubListFacilitiesWrapper key={z.name}>
                              <FacilitiesListItemsWrapper>
                                <FacilitiesItemDot src={FacilitiesDot} />
                                <FacilitiesItem>{z.name}</FacilitiesItem>
                              </FacilitiesListItemsWrapper>
                            </SubListFacilitiesWrapper>
                          ))}
                        </FacilitiesNestedSubWrapper>
                      )}
                    </FacilitiesContentWrapper>
                  </SubListWrapper>
                ))}
              </div>
            ) : (
              <div>
                {facilitieslist.map((x) => (
                  <SubListWrapper
                    selected={selectedItem === x.title}
                    key={x.title}
                  >
                    {selectedItem === x.title ? (
                      <div>
                        <h5>{x.title} Services</h5>
                      </div>
                    ) : null}
                    <FacilitiesContentWrapper>
                      <div>
                        {selectedItem === x.title
                          ? x.nestedItem.map((y) => (
                              <FacilitiesListItemsWrapper key={y.name}>
                                <FacilitiesItemDot src={FacilitiesDot} />
                                <FacilitiesItem>{y.name}</FacilitiesItem>
                              </FacilitiesListItemsWrapper>
                            ))
                          : null}
                      </div>
                      {x.secondNestedItem && (
                        <div>
                          {selectedItem === x.title
                            ? x.secondNestedItem.map((z) => (
                                <SubListFacilitiesWrapper key={z.name}>
                                  <FacilitiesListItemsWrapper>
                                    <FacilitiesItemDot src={FacilitiesDot} />
                                    <FacilitiesItem>{z.name}</FacilitiesItem>
                                  </FacilitiesListItemsWrapper>
                                </SubListFacilitiesWrapper>
                              ))
                            : null}
                        </div>
                      )}
                    </FacilitiesContentWrapper>
                  </SubListWrapper>
                ))}
              </div>
            )}
          </SubFacilitiesWrapper>
        </MaxWidthContainer>
      </FacilitiesServicesContainer>
    </FacilitiesMainContainer>
  );
}

export default FacilitiesServices;
