// In bioWasteTable.js
import React from "react";
import { useState, useMemo } from "react";
import {
  BioPaginationBtnWrapper,
  PaginationWrapper,
  StyledTable,
  TableWrapper,
} from "./bioMedicalWasteStyle";
import TablePagination from "./tablePagination";

const BioWasteReportTable = ({
  reportsData,
  filterValue,
  currentPage,
  totalPages,
  setCurrentPage,
}) => {
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const slicedReports = reportsData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getDisplayName = (item) => {
    if (item.fileName) {
      return item.fileName;
    } else if (item.file) {
      return item.file.replace(/\w\S*/g, (w) =>
        w.replace(/^\w/, (c) => c.toUpperCase())
      );
    } else {
      return "";
    }
  };

  const handleFileClick = (file) => {
    if (file) {
      window.open(file, "_blank");
    }
  };

  return (
    <>
      <TableWrapper>
        <StyledTable>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Reports</th>
              <th>From Date</th>
              <th>To Date</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {slicedReports.length > 0 ? (
              slicedReports.map((item, index) => (
                <tr key={item.id}>
                  <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>{" "}
                  <td
                    onClick={() => handleFileClick(item.file)}
                    style={
                      item.file
                        ? {
                            cursor: "pointer",
                            textDecoration: "underline",
                            textUnderlineOffset: "2px",
                          }
                        : {}
                    }
                  >
                    {getDisplayName(item)}
                  </td>
                  <td>{item.fromDate}</td>
                  <td>{item.toDate}</td>
                  <td>{item.location}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="12" style={{ textAlign: "center" }}>
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </StyledTable>
      </TableWrapper>{" "}
      {reportsData.length > 10 && (
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          handlePageChange={handlePageChange}
        />
      )}
    </>
  );
};

export default BioWasteReportTable;
