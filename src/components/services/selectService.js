// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import {
  ServiceDropListItem,
  ServiceDropList,
  ServiceDropSection,
  ServiceDropContent,
  ServiceMenuContainer,
} from "./serviceStyle";
import { Link } from "gatsby";
export default function SelectService(props) {
  const { serviceList, selectedItem, title } = props;
  const reorderedServiceList = [
    serviceList[selectedItem],
    ...serviceList.slice(0, selectedItem),
    ...serviceList.slice(selectedItem + 1),
  ];
  let list;
  const isBrowser = typeof window !== "undefined";
  if (isBrowser)
    list = window.innerWidth > 768 ? serviceList : reorderedServiceList;
  else list = serviceList;
  return (
    <ServiceMenuContainer>
      <ServiceDropSection title={title}>
        <ServiceDropContent>
          <ServiceDropList>
            {list.map((item) => {
              return (
                <Link
                  className="service-side-bar"
                  to={item.link}
                  key={item.title}
                >
                  <ServiceDropListItem
                    key={item.title}
                    active={item === serviceList[selectedItem]}
                    cusMargin={item.cusMargin}
                  >
                    <h5>{item.title}</h5>
                  </ServiceDropListItem>
                </Link>
              );
            })}
          </ServiceDropList>
        </ServiceDropContent>
      </ServiceDropSection>
    </ServiceMenuContainer>
  );
}
