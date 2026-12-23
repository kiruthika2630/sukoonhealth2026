import React from "react";
import {
  ApplyBtn,
  // BackBtnRespWrapper,
  BioWasteResponsiveFilterWrapper,
  BioWasteSubFilterSection,
  ClearBtn,
  DateFilterSubWrapper,
  DateFilterWrapper,
  FilterBtnWrapper,
  FilterResponsiveWrapper,
  FilterTitleSection,
} from "./bioMedicalWasteStyle";
import Select from "react-select";
// import BackBtn from "../../newDesignImages/sitemap/back_btn.png";
import ClearIcon from "../../newDesignImages/biowaste/clear_icon.svg";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function ResponsiveFilterSection(props) {
  const {
    options,
    filterValue,
    handleChange,
    handleStartDateChange,
    handleEndDateChange,
    handleSubmit,
    // handleBackClick,
    handleClear,
    show,
    CustomInput,
  } = props;

  return (
    <FilterResponsiveWrapper>
      <BioWasteResponsiveFilterWrapper>
        <BioWasteSubFilterSection>
          {/* <>
            <BackBtnRespWrapper onClick={handleBackClick}>
              <img src={BackBtn} alt="back-btn" />
              <p>Back</p>
            </BackBtnRespWrapper>
          </> */}
          <FilterTitleSection>
            <Select
              options={options}
              value={filterValue?.selectedOption}
              onChange={handleChange}
              placeholder="Select Centre"
            />
          </FilterTitleSection>
          <DateFilterWrapper>
            <h3>Select Date Range</h3>
            <DateFilterSubWrapper>
              <DatePicker
                selected={filterValue.startDate}
                onChange={handleStartDateChange}
                dateFormat="dd-MM-yyyy"
                placeholderText="Select start date"
                className="custom-datepicker"
                customInput={<CustomInput />}
              />
              <DatePicker
                selected={filterValue.endDate}
                onChange={handleEndDateChange}
                dateFormat="dd-MM-yyyy"
                placeholderText="Select end date"
                minDate={filterValue.startDate}
                disabled={!filterValue.startDate}
                className="custom-datepicker"
                customInput={<CustomInput />}
              />
            </DateFilterSubWrapper>
            <FilterBtnWrapper>
              <ApplyBtn
                onClick={
                  !(filterValue.startDate && filterValue.endDate)
                    ? null
                    : handleSubmit
                }
                disabled={!(filterValue.startDate && filterValue.endDate)}
              >
                Apply
              </ApplyBtn>
              {show && (
                <ClearBtn onClick={handleClear}>
                  Clear filter <img src={ClearIcon} alt="clear" />
                </ClearBtn>
              )}
            </FilterBtnWrapper>{" "}
          </DateFilterWrapper>
        </BioWasteSubFilterSection>
      </BioWasteResponsiveFilterWrapper>
    </FilterResponsiveWrapper>
  );
}
