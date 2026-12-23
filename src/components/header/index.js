// eslint-disable-next-line no-unused-vars
import React, { useEffect, useCallback, useMemo, useState } from "react";
import { Link, navigate, graphql, useStaticQuery } from "gatsby";
import OutsideClickHandler from "react-outside-click-handler";
import Logo from "../../images/header/sukoon-header-logo.svg";
import ResponsiveLogo from "../../images/header/responsive_header_logo_1199.svg";
import {
  HeaderInnerSection,
  ListWrapper,
  Navbar,
  ResponsiveNavIcon,
  HeaderImageWrapper,
  ResponsiveMenuContainer,
  ResponsiveMenuImageContainer,
  ResponsiveMenuImage,
  ResponsiveNav,
  ResponsiveNavList,
  ResponsiveMenuHeader,
  ResponiveSubMenuWrapper,
  ResponsiveSubMenuList,
  ResponsiveConditionRow,
  ResponsiveNestedLocationsList,
  HeaderWrapper,
  ResponsiveBackground,
  LinkText,
  List,
  HeaderButton,
  HeaderLogo,
  ResponsiveHeaderLogo,
  HeaderIcons,
  ResponsiveHeaderIcons,
} from "./headerStyle";
import SubMenu from "../subMenu";
import { navLinks } from "./headerVariable";
import BookAppointmentModal from "../bookAppointmentModal";
import NavIcon from "../../images/header/navMenu.png";
import Close from "../../images/header/close.png";
import HelpLineBlack from "../../images/header/helpline_dark.png";
import PopUp from "./popUp";
import { FlexAlignCenterContainer } from "../../styles/commonStyle";
import WhatsappIcon from "../../images/header/WhatsappIcon.svg";
import CallIcon from "../../images/header/callLogo.svg";
import ResponsiveWhatsappIcon from "../../images/header/header_whatsapp_resp_1199.svg";

const STRAPI_API_URL =
  process.env.GATSBY_STRAPI_API_URL || "https://api.sukoonhealth.com";
const STRAPI_TOKEN =
  process.env.GATSBY_STRAPI_ACCESS_TOKEN ||
  "8eef56e86a4d863a33d547da01f057e63aefc8853419a80e50412b127dc7ff2855ab2ad757ecc60952760f2c227609694c7fbf8d97a7ea81f48d0201d63ba39a3ee7e9f52683807d9e49488e9a0051f9127ece4555e14dc46b178a195a3e59c32658546e3955df82bc1188e3769d12879e5ecdd732fa03a2ef954b2f05b94a88";

export default function Header({ layout }) {
  const [activeMenu, setActiveMenu] = useState({ img: "", menus: [], name: "" });
  const [disorderLocationMap, setDisorderLocationMap] = useState({});
  const data = useStaticQuery(graphql`
    query HeaderConditionsQuery {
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
          `${STRAPI_API_URL}/api/disorders?populate[disorder_locations][fields][0]=slug&populate[disorder_locations][fields][1]=title&_clientFetch=true&pagination[pageSize]=100`
        ,{
          headers: {
            Authorization: `Bearer ${STRAPI_TOKEN}`,
          },
        });

        if (!response.ok) {
          return;
        }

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

          if (locations.length > 0) {
            map[slugKey] = locations;
          }
        });

        setDisorderLocationMap(map);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Error fetching disorder locations for header:", error);
      }
    };

    if (typeof window !== "undefined") {
      fetchDisorderLocations();
    }
  }, []);

  const conditionsMenus = useMemo(() => {
    const nodes = data?.allStrapiDisorder?.nodes || [];
    const allConditionsLink = {
      title: "All conditions",
      id: "all-conditions",
      link: "/disorders/",
      locations: [],
    };
    const fromCms = nodes
      .filter((node) => node?.slug)
      .sort((a, b) => (a.title || "").localeCompare(b.title || ""))
      .map((node) => {
        const slug = node.slug;
        const linkedLocations = disorderLocationMap[String(slug || "").toLowerCase()] || [];

        return {
          title: node.title || slug,
          id: slug,
          link: `/disorders/${slug}`,
          locations: linkedLocations.map((loc) => ({
            title: loc.title,
            link: `/disorders/${slug}/${loc.slug}`,
          })),
        };
      });
    return [allConditionsLink, ...fromCms];
  }, [data, disorderLocationMap]);
  const navLinksWithConditions = useMemo(
    () =>
      navLinks.map((nav) =>
        nav.name === "Conditions"
          ? {
              ...nav,
              subMenu:
                conditionsMenus.length > 0
                  ? [
                      {
                        title: "Conditions",
                        menus: conditionsMenus,
                      },
                    ]
                  : nav.subMenu,
            }
          : nav
      ),
    [conditionsMenus]
  );
  const [openModal, setOpenModal] = useState(false);
  const [menuClick, setMenuClick] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState("");
  const [expandedConditionId, setExpandedConditionId] = useState(null);
  const [openPopup, setOpenPopup] = useState(false);
  const [isSticky, setSticky] = useState(false);

  const isBrowser = typeof window !== "undefined";

  const closePopUp = useCallback(() => {
    setOpenPopup(false);
  }, [openPopup]);
  const onOpenSubMenu = (img, menus, maxWidth, imgWidth, imgHeight, name) => {
    setActiveMenu({ img, menus, maxWidth, imgWidth, imgHeight, name });
  };

  const onHoverMenus = (nav) => {
    const { img, subMenu, maxWidth, imgWidth, imgHeight, name } = nav;
    if (subMenu) {
      onOpenSubMenu(img || "", subMenu, maxWidth || 400, imgWidth || "400px", imgHeight || "auto", name);
      closePopUp();
    }
  };
  const closeActiveSubMenu = useCallback(() => {
    setActiveMenu({ img: "", menus: [], name: "" });
  }, []);

  const onCloseModal = useCallback(() => {
    setOpenModal(false);
  }, []);

  const onCloseSubMenu = useCallback(() => {
    setActiveSubMenu("");
  }, []);

  const handleMenuClick = useCallback(() => {
    setMenuClick(!menuClick);
    onCloseSubMenu();
    setExpandedConditionId(null);
  }, [menuClick, onCloseSubMenu]);

  const onOpenResponsiveSubMenu = (name) => {
    setActiveSubMenu(name === activeSubMenu ? "" : name);
    setExpandedConditionId(null);
    if (isBrowser) {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  const onToggleConditionLocations = (conditionId) => {
    setExpandedConditionId((prev) => (prev === conditionId ? null : conditionId));
  };

  const showPopup = useCallback(() => {
    setOpenPopup(!openPopup);
  }, [openPopup]);

  // const ImageCursor = {
  //   cursor: "pointer",
  // };

  /* Method that will fix header after a specific scrollable */
  const onScroll = () => {
    const scrollTop = isBrowser ? window.scrollY : "";
    setSticky(scrollTop > 250 ? true : false);
  };
  // Sticky Menu Area
  useEffect(() => {
    if (isBrowser) {
      window.addEventListener("scroll", onScroll);
      return () => {
        window.removeEventListener("scroll", onScroll);
      };
    }
    return "";
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    // Conditions mega menu uses nested flyouts; body overflow:hidden clips the page so
    // tall panels cannot be reached—allow scroll when that menu is open.
    if (activeMenu.img !== "") {
      document.body.style.overflow =
        activeMenu.name === "Conditions" ? "" : "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [activeMenu]);
  useEffect(() => {
    if (activeMenu.name !== "Conditions") return;
    const conditionsNav = navLinksWithConditions.find(
      (nav) => nav.name === "Conditions"
    );
    if (conditionsNav?.subMenu) {
      setActiveMenu({
        img: conditionsNav.img || "",
        menus: conditionsNav.subMenu,
        maxWidth: conditionsNav.maxWidth || 400,
        imgWidth: conditionsNav.imgWidth || "400px",
        imgHeight: conditionsNav.imgHeight || "auto",
        name: conditionsNav.name,
      });
    }
  }, [activeMenu.name, navLinksWithConditions]);

  const handleButtonClick = useCallback(() => {
    window.location.href = "tel:+918448156500 ";
  }, []);

  const renderResponsiveMenus = () => {
    return (
      <ResponsiveNav>
        <ResponsiveNavList>
          {navLinksWithConditions.map((nav) => (
            <li key={nav.name}>
              {nav.name && (
                <ResponsiveMenuHeader
                  onClick={() => onOpenResponsiveSubMenu(nav.name)}
                >
                  <Link to={nav.link} rel="canonical">
                    {nav.name}
                  </Link>
                  {nav.subMenu && (
                    <div>
                      {activeSubMenu !== nav.name ? (
                        <svg
                          width="20"
                          height="11"
                          viewBox="0 0 20 11"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M10.0002 10.9065C9.91433 10.9065 9.82931 10.889 9.75035 10.8552C9.67138 10.8214 9.60011 10.7718 9.54087 10.7096L0.790865 1.95961C0.730539 1.89929 0.682686 1.82767 0.650038 1.74885C0.61739 1.67003 0.600586 1.58555 0.600586 1.50024C0.600586 1.41493 0.61739 1.33045 0.650038 1.25163C0.682686 1.17281 0.730539 1.10119 0.790865 1.04087C0.851191 0.98054 0.922808 0.932686 1.00163 0.900038C1.08045 0.86739 1.16493 0.850586 1.25024 0.850586C1.33555 0.850586 1.42003 0.86739 1.49885 0.900038C1.57767 0.932686 1.64929 0.98054 1.70962 1.04087L10.0002 9.32055L18.2909 1.04087C18.4127 0.919032 18.5779 0.850586 18.7502 0.850586C18.9225 0.850586 19.0878 0.919032 19.2096 1.04087C19.3314 1.1627 19.3999 1.32794 19.3999 1.50024C19.3999 1.67254 19.3314 1.83778 19.2096 1.95961L10.4596 10.7096C10.4004 10.7718 10.3291 10.8214 10.2501 10.8552C10.1712 10.889 10.0862 10.9065 10.0002 10.9065Z"
                            fill="black"
                          />
                        </svg>
                      ) : (
                        <svg
                          onClick={onCloseSubMenu}
                          width="20"
                          height="11"
                          viewBox="0 0 20 11"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M9.99976 0.0935097C10.0857 0.0935097 10.1707 0.11096 10.2497 0.144802C10.3286 0.178645 10.3999 0.228173 10.4591 0.290385L19.2091 9.04039C19.2695 9.10071 19.3173 9.17233 19.35 9.25115C19.3826 9.32997 19.3994 9.41445 19.3994 9.49976C19.3994 9.58507 19.3826 9.66955 19.35 9.74837C19.3173 9.82719 19.2695 9.89881 19.2091 9.95913C19.1488 10.0195 19.0772 10.0673 18.9984 10.1C18.9196 10.1326 18.8351 10.1494 18.7498 10.1494C18.6644 10.1494 18.58 10.1326 18.5011 10.1C18.4223 10.0673 18.3507 10.0195 18.2904 9.95913L9.99976 1.67945L1.70914 9.95913C1.5873 10.081 1.42206 10.1494 1.24976 10.1494C1.07746 10.1494 0.912218 10.081 0.790384 9.95913C0.66855 9.8373 0.600105 9.67206 0.600105 9.49976C0.600105 9.32746 0.66855 9.16222 0.790384 9.04039L9.54039 0.290385C9.59963 0.228173 9.6709 0.178645 9.74987 0.144802C9.82883 0.11096 9.91385 0.0935097 9.99976 0.0935097Z"
                            fill="black"
                          />
                        </svg>
                      )}
                    </div>
                  )}
                </ResponsiveMenuHeader>
              )}
              {nav.subMenu && activeSubMenu === nav.name
                ? nav.subMenu.map((sub) => (
                    <ResponiveSubMenuWrapper key={sub.title}>
                      <h4>{sub.title}</h4>
                      <ResponsiveSubMenuList>
                        {sub.menus.map((menu) => {
                          const hasLocations = nav.name === "Conditions" && menu.locations?.length > 0;
                          const conditionKey = menu.id || menu.link || menu.title;
                          const isExpanded = expandedConditionId === conditionKey;

                          return (
                            <ResponsiveConditionRow key={conditionKey}>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  cursor: hasLocations ? "pointer" : "default",
                                }}
                                role={hasLocations ? "button" : undefined}
                                tabIndex={hasLocations ? 0 : undefined}
                                onClick={
                                  hasLocations
                                    ? () => onToggleConditionLocations(conditionKey)
                                    : undefined
                                }
                                onKeyPress={
                                  hasLocations
                                    ? (e) =>
                                        e.key === "Enter" &&
                                        onToggleConditionLocations(conditionKey)
                                    : undefined
                                }
                              >
                                <Link
                                  to={menu.link}
                                  rel="canonical"
                                  onClick={(e) => hasLocations && e.stopPropagation()}
                                  style={{ flex: 1 }}
                                >
                                  <p style={{ margin: 0 }}>{menu.title}</p>
                                </Link>
                                {hasLocations && (
                                  <svg
                                    width="16"
                                    height="10"
                                    viewBox="0 0 20 11"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    style={{
                                      transform: isExpanded ? "rotate(180deg)" : "none",
                                      flexShrink: 0,
                                      marginLeft: "8px",
                                    }}
                                  >
                                    <path
                                      d="M10.0002 10.9065C9.91433 10.9065 9.82931 10.889 9.75035 10.8552C9.67138 10.8214 9.60011 10.7718 9.54087 10.7096L0.790865 1.95961C0.730539 1.89929 0.682686 1.82767 0.650038 1.74885C0.61739 1.67003 0.600586 1.58555 0.600586 1.50024C0.600586 1.41493 0.61739 1.33045 0.650038 1.25163C0.682686 1.17281 0.730539 1.10119 0.790865 1.04087C0.851191 0.98054 0.922808 0.932686 1.00163 0.900038C1.08045 0.86739 1.16493 0.850586 1.25024 0.850586C1.33555 0.850586 1.42003 0.86739 1.49885 0.900038C1.57767 0.932686 1.64929 0.98054 1.70962 1.04087L10.0002 9.32055L18.2909 1.04087C18.4127 0.919032 18.5779 0.850586 18.7502 0.850586C18.9225 0.850586 19.0878 0.919032 19.2096 1.04087C19.3314 1.1627 19.3999 1.32794 19.3999 1.50024C19.3999 1.67254 19.3314 1.83778 19.2096 1.95961L10.4596 10.7096C10.4004 10.7718 10.3291 10.8214 10.2501 10.8552C10.1712 10.889 10.0862 10.9065 10.0002 10.9065Z"
                                      fill="currentColor"
                                    />
                                  </svg>
                                )}
                              </div>
                              {hasLocations && isExpanded && (
                                <ResponsiveNestedLocationsList>
                                  {menu.locations.map((loc) => (
                                    <Link key={loc.title} to={loc.link} rel="canonical">
                                      <li>{loc.title}</li>
                                    </Link>
                                  ))}
                                </ResponsiveNestedLocationsList>
                              )}
                            </ResponsiveConditionRow>
                          );
                        })}
                      </ResponsiveSubMenuList>
                    </ResponiveSubMenuWrapper>
                  ))
                : ""}
            </li>
          ))}
        </ResponsiveNavList>
      </ResponsiveNav>
    );
  };

  const renderLinks = () => {
    return (
      <Navbar>
        <ListWrapper>
          {navLinksWithConditions.map((nav) => (
            <List
              onMouseEnter={() => onHoverMenus(nav)}
              onClick={() => onHoverMenus(nav)}
              key={`${nav.name}_menu name`}
              cursor={nav.img}
              onMouseLeave={closeActiveSubMenu}
            >
              {nav.icon ? (
                <div
                  onKeyUp={showPopup}
                  role="presentation"
                  onClick={showPopup}
                >
                  {/* <img
                    style={ImageCursor}
                    alt="sukoon phycology center"
                    src={
                      layout === "other" || isSticky ? HelpLineBlack : HelpLine
                    }
                    preload="true"
                  /> */}
                  <OutsideClickHandler onOutsideClick={closePopUp}>
                    {openPopup && <PopUp />}
                  </OutsideClickHandler>
                </div>
              ) : nav.subMenu ? (
                nav.link && nav.link !== "#" ? (
                  <Link to={nav.link} rel="canonical">
                    <LinkText
                      layout={isSticky || layout === "other" ? "other" : ""}
                      rel="canonical"
                      hasSubMenu
                    >
                      {nav.name}
                    </LinkText>
                  </Link>
                ) : (
                  <LinkText
                    layout={isSticky || layout === "other" ? "other" : ""}
                    rel="canonical"
                    hasSubMenu
                  >
                    {nav.name}
                  </LinkText>
                )
              ) : (
                <Link to={nav.link} rel="canonical">
                  <LinkText
                    layout={isSticky || layout === "other" ? "other" : ""}
                  >
                    {" "}
                    {nav.name}{" "}
                  </LinkText>
                </Link>
              )}
              {((activeMenu.img && activeMenu.img === nav.img) || activeMenu.name === nav.name) && (
                <SubMenu
                  onClose={closeActiveSubMenu}
                  title={nav.name}
                  menu={activeMenu}
                />
              )}
            </List>
          ))}
        </ListWrapper>
      </Navbar>
    );
  };

  return (
    <HeaderWrapper layout={layout} id="header-wrapper">
      <HeaderInnerSection>
        <HeaderImageWrapper>
          <ResponsiveNavIcon src={NavIcon} onClick={handleMenuClick} />
          <div 
            role="button"
            tabIndex={0}
            onClick={() => navigate('/', { replace: true })}
            onKeyPress={(e) => e.key === 'Enter' && navigate('/', { replace: true })}
            style={{ cursor: 'pointer' }}
          >
            <HeaderLogo
              src={Logo}
              alt="sukoon phycology center"
              loading="lazy"
              width="200"
              height="60"
            />
            <ResponsiveHeaderLogo
              src={ResponsiveLogo}
              alt="sukoon phycology center"
              loading="lazy"
              width="140"
              height="42"
            />
          </div>
        </HeaderImageWrapper>
        {renderLinks()}
        <FlexAlignCenterContainer>
          <a
            href="https://api.whatsapp.com/send?phone=8448156500"
            target="_blank"
            rel="nofollow"
          >
            <HeaderIcons>
              <img src={WhatsappIcon} alt="whatsapp" preload="true" />
            </HeaderIcons>
            <ResponsiveHeaderIcons>
              <img src={ResponsiveWhatsappIcon} alt="whatsapp" preload="true" />
            </ResponsiveHeaderIcons>
          </a>
          <HeaderButton onClick={handleButtonClick}>
            <HeaderIcons>
              <img src={CallIcon} alt="callIcon" preload="true" />  +91 8448156500
            </HeaderIcons>
            <ResponsiveHeaderIcons>
              <img src={CallIcon} alt="callIcon" preload="true" /> +91 8448156500
            </ResponsiveHeaderIcons>
          </HeaderButton>
        </FlexAlignCenterContainer>
      </HeaderInnerSection>
      <BookAppointmentModal
        open={openModal}
        onCloseModal={onCloseModal}
        fromPath="header"
        title="Book Appointment"
      />
      {menuClick && (
        <ResponsiveMenuContainer>
          {openPopup ? <ResponsiveBackground></ResponsiveBackground> : null}
          <ResponsiveMenuImageContainer>
            <ResponsiveNavIcon src={Close} onClick={handleMenuClick} />
            <OutsideClickHandler onOutsideClick={showPopup}>
              {openPopup ? <PopUp /> : null}
              <ResponsiveMenuImage src={HelpLineBlack} onClick={showPopup} />
            </OutsideClickHandler>
          </ResponsiveMenuImageContainer>
          {renderResponsiveMenus()}
        </ResponsiveMenuContainer>
      )}
    </HeaderWrapper>
  );
}
