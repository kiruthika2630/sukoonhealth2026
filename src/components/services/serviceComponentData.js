import React, { useCallback, useEffect, useState } from "react";
import FacilitiesStyle from "../facilities/facilitiesStyle";
import {
  ServiceFacilitiesContainer,
  ServiceListContainer,
  ServiceListDot,
  ServiceListContainerItem,
  ServiceContainerDescription,
  ServiceWrapper,
  ServiceDescription,
  ServiceNewWrapper,
  ServiceBannerWrapper,
  ServicePICUWrapper,
  OurApproachWrapper,
  ServiceContentBtn,
  BookAppointmentBtnWrapper,
  BookAppointmentRespBtnWrapper,
} from "./serviceStyle";
import SelectService from "./selectService";
import { navigate } from "gatsby";
import ServicePicu from "./servicePicu";
import OurApproach from "./ourApproach";
import OurEvidenceApproach from "./ourEvidenceApproach";
import DownArrow from "../../images/services/showMore_downArrow.svg";
import { MaxWidthContainer } from "../../newDesignComponents/bookAppoinment/style";
import UpArrow from "../../images/facilities/upArrow.svg";
import { PrimaryLargeButton } from "../button";
import { trackCtaClick } from "../../utils/ctaTracking";

function ServiceComponentData(props) {
  const { serviceInfo } = props;
  const [selectedItem, setItem] = React.useState(0);
  const [showMore, setShowMore] = useState(false);
  const [descriptionLength, setDescriptionLength] = useState(0);

  useEffect(() => {
    const normalize = (value) =>
      (value || "")
        .toString()
        .toLowerCase()
        .replace(/[_\s-]+/g, "");
    const target = normalize(props.activeService);
    for (let i = 0; i < serviceInfo.services.length; i++) {
      if (normalize(serviceInfo.services[i].name) === target) {
        setItem(i);
        break;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.activeService]);
  const onSelectItem = useCallback((data) => {
    navigate(data.link);
    setItem(serviceInfo.services.indexOf(data));
  }, []);
  const getIndex = (data) => {
    const finalData = serviceInfo.services[selectedItem];
    return finalData[data];
  };

  const handleClick = () => {
    setShowMore(!showMore);
  };
  const handleBookAppointmentClick = useCallback(() => {
    trackCtaClick({
      ctaName: "Book Appointment",
      ctaLocation: "services_section",
      destination: "http://patient.sukoonhealth.com/",
    });
  }, []);
  function lengthOfDescriptionList(serviceInfo, selectedItem) {
    const activeService = serviceInfo.services[selectedItem];
    if (activeService) {
      setDescriptionLength(activeService.descriptionList.length);
      if (activeService.descriptionList.length <= 3) {
        setShowMore(true);
      }
    }
  }
  useEffect(() => {
    lengthOfDescriptionList(serviceInfo, selectedItem);
  }, [serviceInfo, selectedItem]);

  const noApproachData = ["Intensive_Care_Unit", "Sukoon_At_Home"];

  return (
    <React.Fragment>
      <ServiceFacilitiesContainer>
        <ServiceBannerWrapper>
          <picture className="service-banner-picture">
            <source
              media="(max-width: 768px)"
              srcSet={getIndex("respBgImage")}
            />
            <img
              className="service-banner-img"
              src={getIndex("bgImage")}
              alt=""
              width={1440}
              height={680}
              fetchpriority="high"
              decoding="async"
            />
          </picture>
          <h3>{serviceInfo.name}</h3>
        </ServiceBannerWrapper>
        <MaxWidthContainer>
          <ServiceNewWrapper>
            <SelectService
              onSelect={onSelectItem}
              serviceList={serviceInfo.services}
              serviceTitle={serviceInfo.name}
              selectedItem={selectedItem}
              title={serviceInfo.id}
            />
            <ServiceWrapper
              isEven={false}
              bgImage={getIndex("respBgImage")}
              showMore={showMore}
              title={serviceInfo.id}
              descriptionLength={descriptionLength}
              responsiveHeight={serviceInfo.responsiveheight}
            >
              <FacilitiesStyle.FacilitiesTextWrapper
                id="serviceBanner"
                isService
              >
                <FacilitiesStyle.FacilitiesTitle isService>
                  {getIndex("title")}
                </FacilitiesStyle.FacilitiesTitle>{" "}
                <ServiceDescription
                  dangerouslySetInnerHTML={{ __html: getIndex("description") }}
                ></ServiceDescription>
                {getIndex("subDescriptionList") && (
                  <ServiceDescription
                    dangerouslySetInnerHTML={{
                      __html: getIndex("subDescriptionList"),
                    }}
                  ></ServiceDescription>
                )}
                <ServiceListContainer>
                  {getIndex("descriptionList").map((item) => (
                    <ServiceListContainerItem key={item}>
                      <ServiceListDot>
                        <div></div>
                      </ServiceListDot>
                      <ServiceContainerDescription
                        dangerouslySetInnerHTML={{ __html: item }}
                      />
                    </ServiceListContainerItem>
                  ))}
                  {getIndex("descriptionSub") && (
                    <ServiceDescription>
                      {getIndex("descriptionSub")}
                    </ServiceDescription>
                  )}
                  {getIndex("descriptionSubList") !== undefined &&
                    getIndex("descriptionSubList").map((item) => (
                      <ServiceListContainerItem key={item}>
                        <ServiceListDot>
                          <div></div>
                        </ServiceListDot>
                        <ServiceContainerDescription>
                          {item}
                        </ServiceContainerDescription>
                      </ServiceListContainerItem>
                    ))}
                </ServiceListContainer>{" "}
                <BookAppointmentBtnWrapper>
                  <a
                    href="http://patient.sukoonhealth.com/"
                    target="_blank"
                    rel="canonical"
                    onClick={handleBookAppointmentClick}
                  >
                    <PrimaryLargeButton
                      name="Book Appointment"
                      // onClick={handleClick}
                      id="appoinmentBookModal"
                      className="appoinmentBookModal"
                      type="submit"
                    />
                  </a>
                </BookAppointmentBtnWrapper>
              </FacilitiesStyle.FacilitiesTextWrapper>
            </ServiceWrapper>
            {descriptionLength <= 3 ? null : (
              <ServiceContentBtn>
                <button style={{ display: "flex" }} onClick={handleClick}>
                  {showMore ? "Show less" : "Show more"}
                  <span>
                    <img src={showMore ? UpArrow : DownArrow} alt="arrow" />
                  </span>
                </button>
              </ServiceContentBtn>
            )}
            <BookAppointmentRespBtnWrapper>
              <a
                href="http://patient.sukoonhealth.com/"
                target="_blank"
                rel="canonical"
                onClick={handleBookAppointmentClick}
              >
                <PrimaryLargeButton
                  name="Book Appointment"
                  // onClick={handleClick}
                  id="appoinmentBookModal"
                  className="appoinmentBookModal"
                  type="submit"
                />
              </a>
            </BookAppointmentRespBtnWrapper>
          </ServiceNewWrapper>
        </MaxWidthContainer>
        {noApproachData.includes(props.activeService) ? null : (
          <OurApproachWrapper>
            <OurApproach
              activeTab={props.activeService}
              title={serviceInfo.id}
            />
          </OurApproachWrapper>
        )}
        {serviceInfo.id === "residential" && (
          <MaxWidthContainer>
            <ServicePICUWrapper>
              <ServicePicu />
            </ServicePICUWrapper>
          </MaxWidthContainer>
        )}
        {serviceInfo.id === "rehabilitation" && (
          <MaxWidthContainer>
            <ServicePICUWrapper>
              <OurEvidenceApproach />
            </ServicePICUWrapper>
          </MaxWidthContainer>
        )}
      </ServiceFacilitiesContainer>
    </React.Fragment>
  );
}

export default ServiceComponentData;
