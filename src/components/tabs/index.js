import React, { useEffect } from "react";

import {
  TabActiveListWrapper,
  TabHighlight,
  TabInnerSection,
  TabList,
  TabMainWrapper,
  TabRespWrapper,
  TabWebWrapper,
} from "./tabsStyle";
import { Link } from "gatsby";

export default function Tabs(props) {
  const {
    activeTab,
    tabsArray,
    isService,
    customStyle,
    fullWidth,
    gettabId,
    responsiveGap,
    newDesign,
    facilityhead,
    title,
    noPadding,
    aboutUsPage,
  } = props;
  
  const isBrowser = typeof window !== "undefined";

  const [selectedTab, setActiveTab] = React.useState(activeTab ? activeTab : 0);
  const [orderedTabs, setOrderedTabs] = React.useState(tabsArray || []);
  const [windowScroll, setWindowScroll] = React.useState();

  const onScroll = () => {
    const scrollTop = isBrowser ? window.scrollY : "";
    setWindowScroll(scrollTop > 250 ? true : false);
  };

  React.useEffect(() => {
    setOrderedTabs(tabsArray || []); // Reset orderedTabs when tabsArray changes
  }, [tabsArray]);

  useEffect(() => {
    if (isBrowser) {
      window.addEventListener("scroll", onScroll);
      return () => {
        window.removeEventListener("scroll", onScroll);
      };
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [windowScroll]);

  // Early return after all hooks are called
  if (!tabsArray || tabsArray.length === 0) {
    return null;
  }

  const onChangeTab = (tab) => {
    const tabIdx = tabsArray.indexOf(tab);
    const slicedTabs = [
      ...tabsArray.slice(0, tabIdx),
      ...tabsArray.slice(tabIdx + 1),
    ];
    setOrderedTabs([tab, ...slicedTabs]);
    setActiveTab(tabIdx);
    gettabId(tabIdx);
    if (isBrowser) {
      const elem = document.getElementById(tab.id);
      if (elem !== null) {
        elem.scrollIntoView({ behavior: "smooth", inline: "nearest" });
      }
    }
  };

  const handleOnScroll = (e) => {
    const element = e.target;
    if (
      element.scrollHeight - element.scrollTop ===
      tabsArray[selectedTab].id
    ) {
      return true;
    }
    return "";
  };

  return (
    <>
      <TabWebWrapper>
        <TabMainWrapper
          isService={isService ? isService : false}
          fullwidth={fullWidth}
          responseStyle={responsiveGap}
          facilityhead={facilityhead}
          noPadding={noPadding}
        >
          <TabInnerSection
            widthStyle={customStyle}
            newDesign={newDesign}
            isService={isService ? isService : false}
            facilityhead={facilityhead}
            aboutUsPage={aboutUsPage}
          >
            {tabsArray.map((tab) => (
              <TabList
                isService={isService ? isService : false}
                aboutUsPage={aboutUsPage}
                active={tabsArray[selectedTab].id === tab.id}
                onClick={() => onChangeTab(tab)}
                key={tab.id}
                onScroll={() => {
                  handleOnScroll(tab);
                }}
                newDesign={newDesign}
              >
                {isService ? (
                  <Link
                    // to={`/services/${tab.id}/${tab.initial !== "" && tab.initial}`}
                    to={tab.id}
                  >
                    {tab.name}
                  </Link>
                ) : (
                  <div>
                    {tabsArray[selectedTab].id === tab.id ? (
                      <TabActiveListWrapper
                        active={tabsArray[selectedTab].id === tab.id}
                        title={title}
                        aboutUsPage={aboutUsPage}
                      >
                        {tab.name}
                      </TabActiveListWrapper>
                    ) : (
                      <TabActiveListWrapper
                        title={title}
                        aboutUsPage={aboutUsPage}
                        active={tabsArray[selectedTab].id === tab.id}
                      >
                        {tab.name}
                      </TabActiveListWrapper>
                    )}
                  </div>
                )}
                {isService && tabsArray[activeTab].id === tab.id ? (
                  <TabHighlight isService={isService ? isService : false} />
                ) : null}
              </TabList>
            ))}
          </TabInnerSection>
        </TabMainWrapper>
      </TabWebWrapper>
      <TabRespWrapper>
        <TabMainWrapper
          isService={isService ? isService : false}
          fullwidth={fullWidth}
          responseStyle={responsiveGap}
          facilityhead={facilityhead}
          noPadding={noPadding}
          respWidth
        >
          <TabInnerSection
            widthStyle={customStyle}
            newDesign={newDesign}
            isService={isService ? isService : false}
            facilityhead={facilityhead}
            aboutUsPage={aboutUsPage}
          >
            {orderedTabs.map((tab) => (
              <TabList
                isService={isService ? isService : false}
                aboutUsPage={aboutUsPage}
                active={tabsArray[selectedTab].id === tab.id}
                onClick={() => onChangeTab(tab)}
                key={tab.id}
                onScroll={() => {
                  handleOnScroll(tab);
                }}
                newDesign={newDesign}
              >
                {isService ? (
                  <Link
                    // to={`/services/${tab.id}/${tab.initial !== "" && tab.initial}`}
                    to={tab.id}
                  >
                    {tab.name}
                  </Link>
                ) : (
                  <div>
                    {tabsArray[selectedTab].id === tab.id ? (
                      <TabActiveListWrapper
                        active={tabsArray[selectedTab].id === tab.id}
                        title={title}
                        aboutUsPage={aboutUsPage}
                      >
                        {tab.name}
                      </TabActiveListWrapper>
                    ) : (
                      <TabActiveListWrapper
                        title={title}
                        aboutUsPage={aboutUsPage}
                        active={tabsArray[selectedTab].id === tab.id}
                      >
                        {tab.name}
                      </TabActiveListWrapper>
                    )}
                  </div>
                )}
                {isService && tabsArray[activeTab].id === tab.id ? (
                  <TabHighlight isService={isService ? isService : false} />
                ) : null}
              </TabList>
            ))}
          </TabInnerSection>
        </TabMainWrapper>
      </TabRespWrapper>
    </>
  );
}
