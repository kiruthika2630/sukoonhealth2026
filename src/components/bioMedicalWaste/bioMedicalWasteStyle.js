import styled from "styled-components";
import {
  SitemapBackBtnWrapper,
  SitemapContainer,
  SitemapMainWrapper,
  SitemapTitleWrapper,
} from "../siteMap/siteMapStyle";

const BioMedicalWasteSection = styled(SitemapContainer)`
  background: #f5f7f68f;
`;
const BioWasteTitleWrapper = styled(SitemapTitleWrapper)`
  display: flex;
  @media (max-width: 600px) {
    margin: 2rem 0px 0;
  }
`;
const BioWasteMainWrapper = styled(SitemapMainWrapper)`
  display: flex;
  justify-content: space-between;
  @media (max-width: 1300px) {
    padding: 2rem 5rem;
  }
  @media (max-width: 768px) {
    padding: 1rem;
    flex-direction: column;
  }
`;
const BioWasteFilterSectionWrapper = styled.div`
  padding: 3rem 5rem 0;
  max-width: 1440px;
  margin: 0 auto;
  @media (max-width: 1024px) {
    display: none;
  }
`;
const BioWasteResponsiveFilterWrapper = styled.div`
  display: none;
  @media (max-width: 1024px) {
    display: block;
  }
`;
const BioWasteSubFilterSection = styled.div`
  h3 {
    font-family: "Lato-Bold";
    font-weight: 600;
    font-size: 32px;
    line-height: 44px;
    letter-spacing: 0%;
    color: #484848;
  }
  @media (max-width: 1024px) {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    grid-gap: 1rem;
    background: #f0f7f4;
    h3 {
      display: none;
    }
  }
`;
const FilterTitleSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  .css-b62m3t-container {
    width: 48%;
  }
  .css-13cymwt-control {
    cursor: pointer;
  }
  @media (max-width: 1024px) {
    justify-content: center;
    .css-b62m3t-container {
      width: 100%;
    }
  }
`;
const DateFilterWrapper = styled.div`
  background: #f0f7f4;
  display: flex;
  align-items: center;
  border-radius: 14px;
  padding: 0 1.25rem;
  justify-content: space-between;
  // button {
  //   background: #13443e;
  //   color: #fff;
  //   border-radius: 5px;
  //   font-family: "Lato-Bold";
  //   font-weight: 700;
  //   font-size: 24px;
  //   line-height: 32px;
  //   letter-spacing: 0%;
  //   width: 158px;
  //   height: 70px;
  //   border: none;
  //   &:focus-visible {
  //     outline: none;
  //   }
  // }
  h3 {
    font-family: "Lato-Bold";
    font-weight: 700;
    font-size: 24px;
    line-height: 40px;
    letter-spacing: 0%;
    color: #272727;
  }
  @media (max-width: 1024px) {
    padding: 0;
    grid-gap: 1rem;
    justify-content: space-between;
    flex-direction: column;

    // button {
    //   width: 100%;
    //   height: 48px;
    //   font-size: 16px;
    //   line-height: 28px;
    //   letter-spacing: 0%;
    // }
  }
`;
const ApplyBtn = styled.button`
  background: #13443e;
  color: #fff;
  border-radius: 5px;
  font-family: "Lato-Bold";
  font-weight: 700;
  font-size: 24px;
  line-height: 32px;
  letter-spacing: 0%;
  width: 158px;
  height: 70px;
  border: none;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  opacity: ${(props) => (props.disabled ? "0.5" : "1")};
  transition: opacity 0.2s ease-in-out;
  &:hover {
    box-shadow: rgba(33, 33, 33, 0.6) 0px 0px 11px;
    transition: box-shadow 0.3s ease-in-out;
  }
  &:focus-visible {
    outline: none;
  }
  @media (max-width: 1024px) {
    width: 100%;
    height: 48px;
    font-size: 16px;
    line-height: 28px;
    letter-spacing: 0%;
  }
`;
const DateFilterSubWrapper = styled.div`
  display: flex;
  grid-gap: 10px;
  input {
    width: 200px;
    height: 60px;
    padding: 0 0.75rem;
    border: none;
    border-radius: 6px;
    font-family: "Lato-Regular";
    font-weight: 400;
    font-size: 20px;
    line-height: 28px;
    letter-spacing: 0%;
    color: #272727;
    cursor: pointer;
    box-shadow: 0px 0px 8.5px 0px #0000000d;
    &::placeholder {
      color: #c1c1c1;
    }
  }
  .react-datepicker__day--selected,
  .react-datepicker__day--in-selecting-range,
  .react-datepicker__day--in-range,
  .react-datepicker__month-text--selected,
  .react-datepicker__month-text--in-selecting-range,
  .react-datepicker__month-text--in-range,
  .react-datepicker__quarter-text--selected,
  .react-datepicker__quarter-text--in-selecting-range,
  .react-datepicker__quarter-text--in-range,
  .react-datepicker__year-text--selected,
  .react-datepicker__year-text--in-selecting-range,
  .react-datepicker__year-text--in-range {
    background-color: #13443e;
  }
  .custom-datepicker-wrapper {
    position: relative;
    display: inline-flex;
    align-items: center;
    width: 100%;
  }

  .custom-datepicker {
    width: 100%;
    padding-right: 30px;
  }

  .calendar-icon {
    position: absolute;
    right: 10px;
    cursor: pointer;
    width: 20px;
    height: 20px;
  }

  @media (max-width: 1024px) {
    flex-direction: column;
    width: 100%;
    input {
      width: -webkit-fill-available;
      height: 48px;
      font-size: 12px;
      line-height: 16px;
    }
  }
  @media (max-width: 600px) {
    h2 {
      font-size: 15px !important;
    }
  }
`;

const TableMainWrapper = styled.div`
  padding: 1rem 5rem 3rem;
  max-width: 1440px;
  margin: 0 auto;
  h3 {
    display: none;
  }

  @media (max-width: 768px) {
    padding: 1rem;
    h3 {
      display: block;
      font-family: "Lato-Bold";
      font-weight: 700;
      font-size: 18px;
      line-height: 21.6px;
      letter-spacing: 0%;
      color: #272727;
    }
  }
`;
const TableWrapper = styled.div`
  margin: 20px 0;
  overflow-x: scroll;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;

  th,
  td {
    padding: 1rem 0.75rem;
    border: 1px solid #ddd;
    font-family: "Lato-Regular";
    font-weight: 400;
    font-size: 14px;
    line-height: 18px;
    letter-spacing: 0px;
  }

  th {
    background-color: #13443e;
    color: #fff;
  }
  td {
    color: #272727;
  }
  min-width: 1120px;
  @media (max-width: 600px) {
    td {
      font-size: 12px;
    }
  }
`;

const PaginationWrapper = styled.div`
  display: flex;
  justify-content: end;
  align-items: center;
  gap: 4px;
  margin-top: 10px;
  @media (max-width: 600px) {
    justify-content: center;
  }
`;

const PaginationButton = styled.button`
  margin: 0 0.3rem;
  border: 1px solid #d0d0d0;
  border-radius: 32px;
  display: flex;
  cursor: ${(props) => (props.disabled ? "default" : "pointer")};
  padding: 0.5rem;
  height: 32px;
  width: 32px;
  box-sizing: border-box;
  align-items: center;
  font-size: 13px;
  font-weight: 600;
  background: ${(props) => (props.active ? "#13443E" : "#ffffff")};
  color: ${(props) => (props.active ? "#ffffff" : "#333333")};
  line-height: 16px;
  justify-content: center;
  @media (max-width: 600px) {
    height: 24px;
    width: 24px;
    font-size: 10px;
    margin: 0 0.25rem;
  }
`;

const Ellipsis = styled.span`
  padding: 6px 10px;
  font-weight: bold;
`;
const ImageSectionWrapper = styled.div`
  @media (max-width: 768px) {
    display: flex;
    justify-content: end;
    img {
      width: 140px;
    }
  }
`;
const BackBtnWrapper = styled(SitemapBackBtnWrapper)`
  @media (max-width: 1024px) {
    display: none;
  }
`;
const BackBtnRespWrapper = styled(SitemapBackBtnWrapper)`
  display: none;
  @media (max-width: 1024px) {
    display: flex;
  }
`;
const FilterResponsiveWrapper = styled.div`
  position: sticky;
  z-index: 1000;
  top: 0;
`;
const ClearBtn = styled.button`
  font-family: "Lato-Regular";
  font-weight: 400;
  font-size: 20px;
  line-height: 28px;
  letter-spacing: 0%;
  color: #484848;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0 5px 0 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
  @media (max-width: 1024px) {
    margin: 1rem 0 0;
    width: 100%;
  }
  @media (max-width: 600px) {
    font-size: 14px;
    line-height: 16.8px;
  }
`;
const FilterBtnWrapper = styled.div`
  display: flex;
  @media (max-width: 1024px) {
    width: 100%;
    flex-direction: column;
  }
`;
export {
  BioMedicalWasteSection,
  BioWasteTitleWrapper,
  BioWasteMainWrapper,
  BioWasteFilterSectionWrapper,
  BioWasteSubFilterSection,
  FilterTitleSection,
  DateFilterWrapper,
  DateFilterSubWrapper,
  TableMainWrapper,
  TableWrapper,
  StyledTable,
  PaginationWrapper,
  PaginationButton,
  ImageSectionWrapper,
  BioWasteResponsiveFilterWrapper,
  BackBtnWrapper,
  BackBtnRespWrapper,
  FilterResponsiveWrapper,
  Ellipsis,
  ApplyBtn,
  ClearBtn,
  FilterBtnWrapper,
};
