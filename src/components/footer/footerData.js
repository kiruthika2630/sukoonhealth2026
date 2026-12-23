// eslint-disable-next-line no-unused-vars
import React, { useCallback } from "react";
import FooterStyle from "./footerStyle";
import { Link } from "gatsby-link";
import FooterLogo from "../../images/footer/footerLogo.png";
import { footerData } from "../../newDesignComponents/arrayNewData/arrayNewData";
import { StaticImage } from "gatsby-plugin-image";
function FooterContent() {
  const handleButtonClick = useCallback(() => {
    window.location.href = "tel:+918448156500 ";
  }, []);

  const handleTelePhoneButtonClick = useCallback(() => {
    window.location.href = "tel:+911244265238";
  }, []);

  const handleEmailClick = useCallback(() => {
    window.location.href = "mailto:admissions@sukoonhealth.com";
  }, []);
  const FooterContainerText = () => {
    return (
      <FooterStyle.FooterText>
        <div
          onClick={handleButtonClick}
          onKeyDown={handleButtonClick}
          role="button"
          tabIndex={0}
        >
          <FooterStyle.FooterImageWrapper>
            <StaticImage src="../../images/footer/phone.svg" alt="Phone logo" />
          </FooterStyle.FooterImageWrapper>
          <p>+91 8448156500</p>
        </div>
        <div
          onClick={handleTelePhoneButtonClick}
          onKeyDown={handleTelePhoneButtonClick}
          role="button"
          tabIndex={0}
        >
          <FooterStyle.FooterImageWrapper>
            <StaticImage
              src="../../images/footer/telephone.svg"
              alt="Phone logo"
            />
          </FooterStyle.FooterImageWrapper>
          <p>+91 1244265238</p>
        </div>
        <div
          onClick={handleEmailClick}
          onKeyDown={handleEmailClick}
          role="button"
          tabIndex={0}
        >
          <FooterStyle.FooterImageWrapper>
            <StaticImage
              src="../../images/footer/mail-icon.svg"
              alt="Mail logo"
            />
          </FooterStyle.FooterImageWrapper>
          <p>admissions@sukoonhealth.com</p>
        </div>
      </FooterStyle.FooterText>
    );
  };
  const FooterIcon = () => {
    return (
      <FooterStyle.IconFlex>
        <FooterStyle.FooterIconPadding>
          <a
            href="https://www.facebook.com/sukoonhealth/"
            target="_blank"
            rel="nofollow"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 320 512"
              width="24"
              height="24"
            >
              <path
                d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"
                fill="#fff"
              />
            </svg>
          </a>
        </FooterStyle.FooterIconPadding>
        <FooterStyle.FooterIconPadding>
          <a
            href="https://twitter.com/sukoonhealth"
            rel="nofollow"
            target="_blank"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
              width="24"
              height="24"
            >
              <path
                d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"
                fill="#fff"
              />
            </svg>
          </a>
        </FooterStyle.FooterIconPadding>
        <FooterStyle.FooterIconPadding>
          <a
            href="https://in.linkedin.com/company/sukoon-health"
            target="_blank"
            rel="nofollow"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
              width="24"
              height="24"
            >
              <path
                d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"
                fill="#fff"
              />
            </svg>
          </a>
        </FooterStyle.FooterIconPadding>
        <FooterStyle.FooterIconPadding>
          <a
            href="https://www.instagram.com/sukoonhealth"
            target="_blank"
            rel="nofollow"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
              width="24"
              height="24"
            >
              <path
                d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"
                fill="#fff"
              />
            </svg>
          </a>
        </FooterStyle.FooterIconPadding>
        <FooterStyle.FooterIconPadding>
          <a
            href="https://www.youtube.com/channel/UCbKHCmODxXKUVicMmfouNcg"
            target="_blank"
            rel="nofollow"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              // height="1em"
              viewBox="0 0 576 512"
              width="24"
              height="24"
              fill="#fff"
            >
              <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
            </svg>
          </a>
        </FooterStyle.FooterIconPadding>
      </FooterStyle.IconFlex>
    );
  };
  const currentYear = new Date().getFullYear();
  return (
    <FooterStyle.FooterContainer>
      <FooterStyle.FooterWrapper>
        <FooterStyle.FooterLogoWrapper>
          <FooterStyle.FooterLogoContainer>
            <FooterStyle.SukoonFooterLogoContainer>
              <Link to="/" rel="canonical">
                <FooterStyle.SukoonFooterLogo>
                  <img src={FooterLogo} alt="sukoon logo" loading="lazy" />
                </FooterStyle.SukoonFooterLogo>
              </Link>
            </FooterStyle.SukoonFooterLogoContainer>
            <div>
              <FooterStyle.FooterIcon>
                <FooterIcon />
              </FooterStyle.FooterIcon>
              <FooterContainerText />
            </div>
          </FooterStyle.FooterLogoContainer>
        </FooterStyle.FooterLogoWrapper>
        <FooterStyle.QuicklinkContainer>
          <FooterStyle.QuickLinkHeader>Quick Links</FooterStyle.QuickLinkHeader>
          <FooterStyle.QuickLinkDataContent>
            <FooterStyle.QuickSectionContent>
              {footerData.map((item) => (
                <FooterStyle.QuickSectionWrapper
                  key={item}
                  propsDisplay={item.displayProp}
                >
                  <FooterStyle.QuickSectionContentHeader
                    fontWeight="400"
                    fontSize={item.font}
                    propsDisplay={item.displayProp}
                  >
                    <Link to={item.link} rel="canonical">
                      {item.title}
                    </Link>
                  </FooterStyle.QuickSectionContentHeader>
                  <FooterStyle.QuickWrapperDataContent
                    propsDisplay={item.displayProp}
                  >
                    {item.option.map((option) => (
                      <FooterStyle.QuicksectioncontentData
                        key={option.link}
                        fontWeight={option.bold}
                      >
                        {item.title === "Our Services" ? (
                          <a href={option.link} rel="canonical" target="_blank">
                            {option.title}
                          </a>
                        ) : (
                          <a href={option.link} rel="canonical" target="_blank">
                            {option.title}
                            {/* <p>
                            </p> */}
                          </a>
                        )}
                      </FooterStyle.QuicksectioncontentData>
                    ))}
                  </FooterStyle.QuickWrapperDataContent>
                </FooterStyle.QuickSectionWrapper>
              ))}
            </FooterStyle.QuickSectionContent>
          </FooterStyle.QuickLinkDataContent>
        </FooterStyle.QuicklinkContainer>
      </FooterStyle.FooterWrapper>
      <FooterStyle.FooterCopyRights>
        <div>
          <FooterStyle.CorporateDisclosures>
            <strong>SUKOON HEALTHCARE SERVICES PRIVATE LIMITED</strong> <br/>(CIN: U74999DL2019PTC349582), 31, Okhla Phase III, Okhla Industrial Estate, New Delhi, Delhi, 110020 
          </FooterStyle.CorporateDisclosures>
          
        </div>
        <FooterStyle.CopyrightText>
          &copy; {currentYear} Sukoon Health &nbsp;&nbsp;&nbsp;
          |&nbsp;&nbsp;&nbsp; All rights reserved
        </FooterStyle.CopyrightText>
      </FooterStyle.FooterCopyRights>
    </FooterStyle.FooterContainer>
  );
}

export default FooterContent;
