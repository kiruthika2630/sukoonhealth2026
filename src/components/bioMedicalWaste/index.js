import React from "react";
import {
  ApplyBtn,
  // BackBtnWrapper,
  BioMedicalWasteSection,
  BioWasteFilterSectionWrapper,
  BioWasteMainWrapper,
  BioWasteSubFilterSection,
  BioWasteTitleWrapper,
  ClearBtn,
  DateFilterSubWrapper,
  DateFilterWrapper,
  FilterBtnWrapper,
  FilterTitleSection,
  ImageSectionWrapper,
  TableMainWrapper,
} from "./bioMedicalWasteStyle";
import BackBtn from "../../newDesignImages/sitemap/back_btn.png";
import Title from "../../newDesignComponents/title";
import BioWasteBg from "../../newDesignImages/biowaste/bio_medical_waste_bg.png";
import Select from "react-select";
import { reportsData } from "../../newDesignComponents/arrayNewData/arrayNewData";
import BioWasteReportTable from "./bioWasteTable";
import ResponsiveFilterSection from "./responsiveFilterSection";
import ClearIcon from "../../newDesignImages/biowaste/clear_icon.svg";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import CalendarIcon from "../../newDesignImages/biowaste/calendar-icon.svg";

export default function BioMedicalWasteComp() {
  const [filterValue, setFilterValue] = React.useState({
    selectedOption: { value: "All", label: "All" },
    startDate: "",
    endDate: "",
  });
  const [filteredReports, setFilteredReports] = React.useState(reportsData);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(0);
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const calculateTotalPages = () => {
      const itemsPerPage = 10;
      setTotalPages(Math.ceil(filteredReports.length / itemsPerPage));
    };
    calculateTotalPages();
  }, [filteredReports]);

  const options = [
    { value: "All", label: "All" },
    { value: "Chhatarpur", label: "Chhatarpur" },
    { value: "Gurgaon", label: "Gurgaon" },
    { value: "Bengaluru", label: "Bengaluru" },
  ];
  const handleChange = (selectedOption) => {
    setFilterValue({ ...filterValue, selectedOption });
  };

  const handleStartDateChange = (date) => {
    setFilterValue((prev) => ({ ...prev, startDate: date }));
  };

  const handleEndDateChange = (date) => {
    setFilterValue((prev) => ({ ...prev, endDate: date }));
  };

  // const handleBackClick = () => {
  //   window.history.back();
  // };
  React.useEffect(() => {
    let filteredData = reportsData;

    if (filterValue.selectedOption.value !== "All") {
      filteredData = reportsData.filter(
        (report) => report.location === filterValue.selectedOption.value
      );
    }
    setFilteredReports(filteredData);
  }, [filterValue]);

  const handleSubmit = () => {
    setShow(true);
    const filteredData = reportsData.filter((report) => {
      const reportFromDate = report.fromDate.includes("/")
        ? new Date(report.fromDate.split("/").reverse().join("-"))
        : new Date(report.fromDate);

      const reportToDate = report.toDate.includes("/")
        ? new Date(report.toDate.split("/").reverse().join("-"))
        : new Date(report.toDate);
      const startDate = new Date(filterValue.startDate);
      const endDate = new Date(filterValue.endDate);
      return (
        (reportFromDate >= startDate && reportFromDate <= endDate) ||
        (reportToDate >= startDate && reportToDate <= endDate) ||
        (reportFromDate <= startDate && reportToDate >= endDate)
      );
    });
    setFilteredReports(filteredData);
  };
  const handleClear = () => {
    setFilterValue({ ...filterValue, startDate: "", endDate: "" });
    setShow(false);
  };
  const CustomInput = React.forwardRef(
    ({ value, onClick, placeholder }, ref) => (
      <div className="custom-datepicker-wrapper" onClick={onClick}>
        <input
          ref={ref}
          value={value}
          placeholder={placeholder}
          readOnly
          className="custom-datepicker"
        />
        <img src={CalendarIcon} alt="Calendar" className="calendar-icon" />
      </div>
    )
  );
  return (
    <div>
      <ResponsiveFilterSection
        options={options}
        filterValue={filterValue}
        handleChange={handleChange}
        handleStartDateChange={handleStartDateChange}
        handleEndDateChange={handleEndDateChange}
        handleSubmit={handleSubmit}
        // handleBackClick={handleBackClick}
        handleClear={handleClear}
        show={show}
        CustomInput={CustomInput}
      />
      <BioMedicalWasteSection>
        <BioWasteMainWrapper>
          <div>
            {/* <BackBtnWrapper onClick={handleBackClick}>
              <img src={BackBtn} alt="back-btn" />
              <p>Back</p>
            </BackBtnWrapper> */}
            <BioWasteTitleWrapper>
              <Title title="Bio Medical Waste" subTitle="" h1Tag />
            </BioWasteTitleWrapper>{" "}
          </div>
          <ImageSectionWrapper>
            <img src={BioWasteBg} alt="bg" />
          </ImageSectionWrapper>
        </BioWasteMainWrapper>
      </BioMedicalWasteSection>
      <BioWasteFilterSectionWrapper>
        <BioWasteSubFilterSection>
          <FilterTitleSection>
            <h3>Annual Bio Medical Waste Report</h3>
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
                placeholderText="Start date"
                className="custom-datepicker"
                customInput={<CustomInput />}
                // highlightDates={[new Date()]}
              />
              <DatePicker
                selected={filterValue.endDate}
                onChange={handleEndDateChange}
                dateFormat="dd-MM-yyyy"
                placeholderText="End date"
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
            </FilterBtnWrapper>
          </DateFilterWrapper>
        </BioWasteSubFilterSection>
      </BioWasteFilterSectionWrapper>
      <TableMainWrapper>
        <h3>Annual Bio Medical Waste Report</h3>
        <BioWasteReportTable
          reportsData={filteredReports}
          filterValue={filterValue}
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      </TableMainWrapper>
    </div>
  );
}
