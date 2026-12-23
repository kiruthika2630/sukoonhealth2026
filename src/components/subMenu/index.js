import React from "react";
import {
  SubMenuContainer,
  MenuInnerSection,
  SubMenuListWrapper,
  SubMenuImageWrapper,
} from "./subMenuStyle";
import { Link, navigate } from "gatsby";
import CloudinaryImage from "../CloudinaryImage";
export default function Submenu({ top, menu, onClose, title }) {
  const { img, menus, maxWidth, imgHeight } = menu;
  const [, setLoading] = React.useState(true);
  const [activeConditionKey, setActiveConditionKey] = React.useState(null);

  const closeMenu = React.useCallback(() => {
    onClose();
  });

  const handleSubmenuClick = (event, path) => {
    event.preventDefault();
    closeMenu();
    if (path) {
      navigate(path);
    }
  };

  const handleFun = (name) => {
    return name;
  };
  const topVal = img ? "95px" : (top || "95px");
  React.useEffect(() => {
    if (menus.length > 0) {
      setTimeout(() => {
        setLoading(false);
      }, 3500);
    } else {
      setLoading(true);
    }
  }, [menus.length]);

  return (
    <SubMenuContainer top={topVal}>
      {menus.length > 0 ? (
        <MenuInnerSection>
          {menus.map((menuObj) => (
            <SubMenuListWrapper key={menuObj.title}>
              <h6
                onKeyDown={() => handleFun(menuObj.title)}
                role="presentation"
                onClick={() => handleFun(menuObj.title)}
              >
                <span>{menuObj.title}</span>
              </h6>
              <ul>
                {menuObj.menus.map((innerSubMenu) => {
                  const conditionKey =
                    innerSubMenu.id || innerSubMenu.link || innerSubMenu.title;
                  const showLocations =
                    title === "Conditions" &&
                    activeConditionKey === conditionKey &&
                    innerSubMenu.locations &&
                    innerSubMenu.locations.length > 0;
                  const hasLocations =
                    title === "Conditions" &&
                    innerSubMenu.locations &&
                    innerSubMenu.locations.length > 0;

                  return (
                  <li
                    key={conditionKey}
                    onClick={closeMenu}
                    onKeyDown={closeMenu}
                    role="presentation"
                    className={hasLocations ? "has-nested" : ""}
                  >
                    <div
                      className="nested-trigger-wrapper"
                      onMouseEnter={() => setActiveConditionKey(conditionKey)}
                      onMouseLeave={() => setActiveConditionKey(null)}
                      role="presentation"
                    >
                      <div>
                        <Link
                          to={
                            innerSubMenu.link !== undefined ? innerSubMenu.link : "/"
                          }
                          rel="canonical"
                          onClick={(event) =>
                            handleSubmenuClick(
                              event,
                              innerSubMenu.link !== undefined ? innerSubMenu.link : "/"
                            )
                          }
                        >
                          {innerSubMenu.title}
                        </Link>
                      </div>
                      {showLocations && (
                        <ul className="nested-location-menu">
                          {innerSubMenu.locations.map((locationItem) => (
                            <li
                              key={`${innerSubMenu.title}-${locationItem.title}`}
                              onClick={closeMenu}
                              onKeyDown={closeMenu}
                              role="presentation"
                            >
                              <Link
                                to={
                                  locationItem.link !== undefined
                                    ? locationItem.link
                                    : "/"
                                }
                                rel="canonical"
                                onClick={(event) =>
                                  handleSubmenuClick(
                                    event,
                                    locationItem.link !== undefined
                                      ? locationItem.link
                                      : "/"
                                  )
                                }
                              >
                                {locationItem.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                );
              })}
              </ul>
            </SubMenuListWrapper>
          ))}
          {img && (
          <SubMenuImageWrapper maxWidth={maxWidth} imgHeight={imgHeight}>
            {title === "Services" && (
              <CloudinaryImage
                alt="Services menu"
                src="../../images/header/servicesMenu.png"
                imgStyle={{
                  borderRadius: "10px",
                }}
              />
            )}
            {title === "Locations" && (
              <CloudinaryImage
                alt="Locations menu"
                imgStyle={{
                  borderRadius: "10px",
                }}
                src="../../images/header/location_header.svg"
              />
            )}
            {title === "More" && (
              <CloudinaryImage
                alt="More menu"
                src="../../images/header/moreMenu_1.svg"
              />
            )}
              {title === "Conditions" && (
                <CloudinaryImage
                  alt="Conditions"
                  src="../../images/conditions-thumb.jpg"
                  imgStyle={{
                    borderRadius: "10px",
                  }}
                />
              )}
          </SubMenuImageWrapper>
          )}
        </MenuInnerSection>
      ) : (
        ""
      )}
    </SubMenuContainer>
  );
}
