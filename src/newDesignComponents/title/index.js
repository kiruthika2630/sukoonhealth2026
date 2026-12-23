// eslint-disable-next-line no-unused-vars
import React from "react";
import styled from "styled-components";

const TitleWrapper = styled.div`
  max-width: ${(props) => (props.maxwidthContainer ? "1440px" : "fit-content")};
  margin: ${(props) => (props.maxwidthContainer ? "0 auto" : "0")};
  @media (max-width: 768px) {
    margin: 0rem;
  }
`;
const Maintitle = styled.h2`
  margin: 0;
  font-family: ${(props) =>
    props.fontFamily ? props.fontFamily : "Lucida-Bold"};
  font-weight: ${(props) => (props.fontWeight ? props.fontWeight : "600")};
  font-size: ${(props) => (props.fontSize ? props.fontSize : "36px")};
  color: ${(props) => (props.headerColor ? props.headerColor : "#272727")};
  line-height: ${(props) => (props.lineHeight ? props.lineHeight : "44px")};
  margin: ${(props) =>
    props.propsMargin
      ? props.propsMargin
      : props.disorderPage
      ? "28px 0 0.625rem"
      : "28px 0 1.25rem"};

  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: ${(props) =>
      props.responsiveFont ? props.responsiveFont : "32px"};
    line-height: 42px;
    margin: 0 0 0;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: ${(props) =>
      props.responsiveFont ? props.responsiveFont : "32px"};
    line-height: 42px;
  }
  @media (max-width: 768px) {
    font-size: ${(props) =>
      props.mobResponsiveFont ? props.mobResponsiveFont : "24px"}!important;
    line-height: ${(props) =>
      props.mobResponsiveFont
        ? props.lineHeightResp
          ? "36px"
          : "32px"
        : "32px"} !important;
    margin: ${({ disorderPage }) =>
      disorderPage ? "0 0 0.625rem" : "0 0 0rem"};
  }
  @media (max-width: 375px) {
    font-size: 24px 
    line-height: 32px 
  }
`;
const MaintitleH1 = styled.h1`
  margin: 0;
  font-family: ${(props) =>
    props.fontFamily ? props.fontFamily : "Lucida-Bold"};
  font-weight: ${(props) => (props.fontWeight ? props.fontWeight : "600")};
  font-size: ${(props) => (props.fontSize ? props.fontSize : "36px")};
  color: ${(props) => (props.headerColor ? props.headerColor : "#272727")};
  line-height: ${(props) => (props.lineHeight ? props.lineHeight : "44px")};
  margin: ${(props) => (props.propsMargin ? props.propsMargin : "0 0 0.75rem")};

  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: ${(props) =>
      props.responsiveFont ? props.responsiveFont : "32px"};
    line-height: 42px;
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: ${(props) =>
      props.responsiveFont ? props.responsiveFont : "32px"};
    line-height: 42px;
  }
  @media (max-width: 768px) {
    font-size: ${(props) =>
      props.mobResponsiveFont ? props.mobResponsiveFont : "24px"}!important;
    line-height: ${(props) =>
      props.mobResponsiveFont
        ? props.lineHeightResp
          ? "36px"
          : "32px"
        : "32px"} !important;
    margin: 0 0 0.65rem;
  }
`;
const SubTitle = styled.p`
  margin: ${({ bottomSubTitleMargin }) =>
    bottomSubTitleMargin ? "0 2rem 2.5rem 0" : "0"};
  font-family: ${(props) =>
    props.fontFamilySubHeader ? props.fontFamilySubHeader : "Lato-Regular"};
  font-size: ${(props) =>
    props.subHeaderFontSize ? props.subHeaderFontSize : "22px"};
  color: ${(props) =>
    props.subHeaderColor ? props.subHeaderColor : "#656565"};
  font-weight: ${(props) =>
    props.subHeaderFontWeight ? props.subHeaderFontWeight : "400"};
  line-height: ${(props) =>
    props.subLineHeight ? props.subLineHeight : "38px"};
  letter-spacing: 0em;
  a,
  p a,
  span a,
  li a,
  strong a,
  em a {
    text-decoration: underline;
    color: rgb(19, 68, 62);
    font-weight: ${(props) => (props.disorderPage ? "600" : "400")};
    &:hover {
      color: rgb(19, 68, 62);
      text-decoration: underline;
    }
    &:visited {
      color: rgb(19, 68, 62);
    }
  }

  @media (max-width: 1199px) and (min-width: 992px) {
    font-size: ${(props) => (props.subHeaderFontSize ? "24px" : "22px")};
    line-height: ${(props) => (props.responsiveSubline ? "32px" : "32px")};
    margin: ${(props) =>
      props.bottomSubTitleMargin
        ? "-1rem 2rem 3rem 0"
        : props.responsiveSubline
        ? "-5px 0 0"
        : "0px 0 0"};
  }
  @media (max-width: 992px) and (min-width: 768px) {
    font-size: ${(props) => (props.subHeaderFontSize ? "24px" : "22px")};
    line-height: ${(props) =>
      props.responsiveSubline ? props.responsiveSubline : "32px"};
    margin: ${(props) =>
      props.bottomSubTitleMargin
        ? "-1rem 2rem 3rem 0"
        : props.responsiveSubline
        ? "-5px 0 0"
        : "0px 0 0"};
  }

  @media (max-width: 768px) {
    font-size: ${(props) => (props.mobResponsiveFont ? "18px" : "18px")};
    line-height: 28px;
    font-weight: ${(props) =>
      props.subHeaderFontWeight ? props.subHeaderFontWeight : "400"};
    font-family: ${(props) =>
      props.fontFamilySubHeader ? props.fontFamilySubHeader : "Lato-Regular"};
    margin: ${(props) =>
      props.bottomSubTitleMargin
        ? "-1rem 2rem 0rem 0"
        : props.responsiveSubline
        ? "0"
        : "0"};
  }
  @media (max-width: 375px) {
    font-size: 16px;
    line-height: 30px;
  }
`;
function Title(props) {
  const {
    title,
    subTitle,
    headerColor,
    subHeaderColor,
    fontSize,
    fontFamily,
    fontWeight,
    lineHeight,
    subLineHeight,
    propsMargin,
    maxwidthContainer,
    responsiveFont,
    responsiveSubline,
    mobResponsiveFont,
    lineHeightResp,
    h1Tag,
    subHeaderFontSize,
    subHeaderFontWeight,
    fontFamilySubHeader,
    disorderPage,
    bottomSubTitleMargin,
    headingId,
    headingTag,
  } = props;
  return (
    <TitleWrapper maxwidthContainer={maxwidthContainer}>
      {title ? (
        <>
          {h1Tag ? (
            <MaintitleH1
              id={headingId}
              headerColor={headerColor}
              fontSize={fontSize}
              fontFamily={fontFamily}
              fontWeight={fontWeight}
              lineHeight={lineHeight}
              propsMargin={propsMargin}
              responsiveFont={responsiveFont}
              mobResponsiveFont={mobResponsiveFont}
              lineHeightResp={lineHeightResp}
            >
              {title}
            </MaintitleH1>
          ) : (
            <Maintitle
              as={headingTag}
              id={headingId}
              headerColor={headerColor}
              fontSize={fontSize}
              fontFamily={fontFamily}
              fontWeight={fontWeight}
              lineHeight={lineHeight}
              propsMargin={propsMargin}
              responsiveFont={responsiveFont}
              mobResponsiveFont={mobResponsiveFont}
              lineHeightResp={lineHeightResp}
              disorderPage={disorderPage}
            >
              {title}
            </Maintitle>
          )}
        </>
      ) : (
        <p></p>
      )}
      {responsiveSubline ? "" : ""}
      {subTitle ? (
        <SubTitle
          subHeaderColor={subHeaderColor}
          lineHeight={lineHeight}
          subLineHeight={subLineHeight}
          responsiveSubline={responsiveSubline}
          mobResponsiveFont={mobResponsiveFont}
          dangerouslySetInnerHTML={{ __html: subTitle }}
          subHeaderFontSize={subHeaderFontSize}
          subHeaderFontWeight={subHeaderFontWeight}
          fontFamilySubHeader={fontFamilySubHeader}
          disorderPage={disorderPage}
          bottomSubTitleMargin={bottomSubTitleMargin}
        ></SubTitle>
      ) : (
        ""
      )}
    </TitleWrapper>
  );
}

export default Title;
export { SubTitle };
