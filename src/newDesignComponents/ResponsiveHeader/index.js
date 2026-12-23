import React, { useMemo, useEffect, useState, useCallback } from "react";
import { Link, navigate, graphql, useStaticQuery } from "gatsby";
import {
  CallContainerWrapper,
  CloseIconContainer,
  HeaderCallWrapper,
  HeaderLogoWrapper,
  HeaderWrapper,
  MenuContainerWrapper,
  MenuWrapper,
  PhoneWrapper,
  SubLinkMenu,
  SubMenuHeader,
  SubMenuMainWrapper,
  SubMenuWrapper,
  ConditionRow,
  NestedLocationsList,
} from "./responsiveHeaderStyle";
import { getUrlFromImportPath } from "../../utils/cloudinary";
import { menuData } from "../arrayNewData/arrayNewData";

const STRAPI_API_URL =
  process.env.GATSBY_STRAPI_API_URL || "https://api.sukoonhealth.com";
const STRAPI_TOKEN =
  process.env.GATSBY_STRAPI_ACCESS_TOKEN ||
  "8eef56e86a4d863a33d547da01f057e63aefc8853419a80e50412b127dc7ff2855ab2ad757ecc60952760f2c227609694c7fbf8d97a7ea81f48d0201d63ba39a3ee7e9f52683807d9e49488e9a0051f9127ece4555e14dc46b178a195a3e59c32658546e3955df82bc1188e3769d12879e5ecdd732fa03a2ef954b2f05b94a88";
const Logo = getUrlFromImportPath("../../newDesignImages/homepage/logoIcon.svg");
const Call = getUrlFromImportPath("../../newDesignImages/homepage/call.svg");
const OldPhone = getUrlFromImportPath("../../newDesignImages/homepage/oldPhone.svg");
const NewPhone = getUrlFromImportPath("../../newDesignImages/homepage/newPhone.svg");
const IconClose = getUrlFromImportPath("../../newDesignImages/homepage/ion_close.svg");
const DownArrow = getUrlFromImportPath("../../newDesignImages/homepage/downArrow.svg");
const UpArrow = getUrlFromImportPath("../../newDesignImages/homepage/upArrow.svg");

function ResponsiveHeader() {
  const [menuItem, setMenuItem] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(null);
  const [expandedConditionId, setExpandedConditionId] = React.useState(null);
  const [disorderLocationMap, setDisorderLocationMap] = useState({});
  const data = useStaticQuery(graphql`
    query ResponsiveHeaderConditionsQuery {
      allStrapiDisorder {
        nodes {
          slug
          title
        }
      }
    }
  `);

  useEffect(() => {
    const fetchDisorderLocations = async () => {
      try {
        const response = await fetch(
          `${STRAPI_API_URL}/api/disorders?populate[disorder_locations][fields][0]=slug&populate[disorder_locations][fields][1]=title&_clientFetch=true&pagination[pageSize]=100`,
          {
            headers: {
              Authorization: `Bearer ${STRAPI_TOKEN}`,
            },
          }
        );
        if (!response.ok) return;
        const json = await response.json();
        const map = {};
        const normalizeRelationEntries = (relation) => {
          if (!relation) return [];
          if (Array.isArray(relation)) return relation;
          if (Array.isArray(relation.data)) return relation.data;
          if (relation.data) return [relation.data];
          return [];
        };
        (json?.data || []).forEach((record) => {
          const attributes = record.attributes || record;
          const slug = attributes.slug;
          if (!slug) return;
          const slugKey = String(slug).toLowerCase();
          const relationData = normalizeRelationEntries(attributes.disorder_locations);
          const locations = relationData
            .map((loc) => {
              const locAttributes = loc.attributes || loc;
              if (!locAttributes?.slug) return null;
              return {
                slug: locAttributes.slug,
                title: locAttributes.title || locAttributes.slug,
              };
            })
            .filter(Boolean);
          if (locations.length > 0) map[slugKey] = locations;
        });
        setDisorderLocationMap(map);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Error fetching disorder locations for header:", error);
      }
    };
    if (typeof window !== "undefined") fetchDisorderLocations();
  }, []);

  const conditionsSubMenu = useMemo(() => {
    const nodes = data?.allStrapiDisorder?.nodes || [];
    return nodes
      .filter((node) => node?.slug)
      .sort((a, b) => (a.title || "").localeCompare(b.title || ""))
      .map((node) => {
        const slug = node.slug;
        const linkedLocations = disorderLocationMap[String(slug || "").toLowerCase()] || [];
        return {
          title: node.title || node.slug,
          id: slug,
          link: `/disorders/${node.slug}`,
          locations: linkedLocations.map((loc) => ({
            title: loc.title,
            link: `/disorders/${node.slug}/${loc.slug}`,
          })),
        };
      });
  }, [data, disorderLocationMap]);

  const menuDataWithConditions = useMemo(
    () =>
      menuData.map((item) =>
        item.title === "Conditions"
          ? {
              ...item,
              subMenu: conditionsSubMenu.length ? conditionsSubMenu : item.subMenu,
            }
          : item
      ),
    [conditionsSubMenu]
  );

  React.useEffect(() => {
    if (menuItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [menuItem]);

  const handleClickFunction = React.useCallback(() => {
    setMenuItem(!menuItem);
    setExpandedConditionId(null);
  }, [menuItem]);

  const handleButtonClick = React.useCallback(() => {
    window.location.href = "tel:+918448156500 ";
  }, []);

  const handleTelePhoneButtonClick = React.useCallback(() => {
    window.location.href = "tel:+911244265238";
  }, []);

  const handleMenuOpen = React.useCallback((index) => {
    setMenuOpen((prevState) => (prevState === index ? null : index));
    setExpandedConditionId(null);
  }, []);

  const onToggleConditionLocations = useCallback((conditionId) => {
    setExpandedConditionId((prev) => (prev === conditionId ? null : conditionId));
  }, []);

  const handleNavigation = React.useCallback((link) => {
    if (!link) return;
    const normalized =
      link === "/psychiatric-hospital-in-gurgaon"
        ? "/psychiatric-hospital-in-gurgaon/"
        : link;
    navigate(normalized);
    window.scrollTo(0, 0);
  }, []);
  
  const navigateToHome = React.useCallback(() => {
    navigate('/', { replace: true });
    window.scrollTo(0, 0);
  }, []);
  return (
    <React.Fragment>
      <HeaderWrapper>
        <HeaderLogoWrapper>
          <div onClick={navigateToHome} style={{ cursor: 'pointer' }}>
            <img src={Logo} alt="logo" loading="lazy" />
          </div>
          <p onClick={handleClickFunction} style={{ cursor: 'pointer' }}>Menu</p>
        </HeaderLogoWrapper>
        <HeaderCallWrapper onClick={handleButtonClick}>
          <img src={Call} alt="logo" preload="true" />
        </HeaderCallWrapper>
      </HeaderWrapper>
      {menuItem && (
        <MenuWrapper isOpen={menuOpen}>
          <CloseIconContainer
            role="button"
            tabIndex={0}
            onClick={handleClickFunction}
            onKeyPress={handleClickFunction}
          >
            <img src={IconClose} alt="close" preload="true" />
          </CloseIconContainer>
          <CallContainerWrapper>
            <PhoneWrapper onClick={handleButtonClick}>
              <img src={OldPhone} alt="old phone" preload="true" />
              <p>+91 84481 56500</p>
            </PhoneWrapper>
            <PhoneWrapper onClick={handleTelePhoneButtonClick}>
              <img src={NewPhone} alt="new phone" preload="true" />
              <p>+91 1244265238</p>
            </PhoneWrapper>
          </CallContainerWrapper>
          <SubMenuMainWrapper>
            {menuDataWithConditions.map((item, index) => (
              <MenuContainerWrapper key={item.url}>
                {item.subMenu ? (
                  <SubMenuWrapper>
                    <SubMenuHeader onClick={() => handleMenuOpen(index)}>
                      <p>{item.title}</p>
                      <img
                        src={menuOpen === index ? UpArrow : DownArrow}
                        alt="down-arrow"
                        preload="true"
                      />
                    </SubMenuHeader>
                    {menuOpen === index ? (
                      <SubLinkMenu>
                        {item.title === "Conditions" &&
                        item.subMenu.some((s) => s.locations?.length > 0) ? (
                          item.subMenu.map((subData) => {
                            const hasLocations = subData.locations?.length > 0;
                            const conditionKey = subData.id || subData.link || subData.title;
                            const isExpanded = expandedConditionId === conditionKey;
                            return (
                              <ConditionRow key={conditionKey}>
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: "8px",
                                  }}
                                >
                                  <a
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleNavigation(subData.link);
                                    }}
                                    href={subData.link}
                                    rel="canonical"
                                    style={{ flex: 1 }}
                                  >
                                    {subData.title}
                                  </a>
                                  {hasLocations && (
                                    <span
                                      role="button"
                                      tabIndex={0}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        onToggleConditionLocations(conditionKey);
                                      }}
                                      onKeyPress={(e) => {
                                        if (e.key === "Enter") {
                                          e.preventDefault();
                                          onToggleConditionLocations(conditionKey);
                                        }
                                      }}
                                      style={{ cursor: "pointer", padding: 4 }}
                                      aria-label={isExpanded ? "Collapse locations" : "Expand locations"}
                                    >
                                      <img
                                        src={isExpanded ? UpArrow : DownArrow}
                                        alt=""
                                        style={{
                                          width: 16,
                                          height: 10,
                                          transform: isExpanded ? "rotate(180deg)" : "none",
                                        }}
                                      />
                                    </span>
                                  )}
                                </div>
                                {hasLocations && isExpanded && (
                                  <NestedLocationsList>
                                    {subData.locations.map((loc) => (
                                      <a
                                        key={loc.title}
                                        href={loc.link}
                                        onClick={(e) => {
                                          e.preventDefault();
                                          handleNavigation(loc.link);
                                        }}
                                        rel="canonical"
                                      >
                                        {loc.title}
                                      </a>
                                    ))}
                                  </NestedLocationsList>
                                )}
                              </ConditionRow>
                            );
                          })
                        ) : (
                          item.subMenu.map((subData) => (
                            <a
                              key={subData.link || subData.title}
                              href={subData.link || subData.url || "#"}
                              onClick={(e) => {
                                e.preventDefault();
                                handleNavigation(subData.link || subData.url);
                              }}
                              rel="canonical"
                            >
                              {subData.title}
                            </a>
                          ))
                        )}
                      </SubLinkMenu>
                    ) : null}
                  </SubMenuWrapper>
                ) : (
                  <Link to={item.url} rel="canonical">
                    {item.title}
                  </Link>
                )}
              </MenuContainerWrapper>
            ))}
          </SubMenuMainWrapper>
        </MenuWrapper>
      )}
    </React.Fragment>
  );
}

export default ResponsiveHeader;
