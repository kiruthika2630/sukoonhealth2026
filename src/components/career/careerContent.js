import React, { useCallback, useEffect } from "react";
import Dropdown from "../dropdown";
import CareerCard from "../careerCard";
import { getMediaDatas } from "../../api";
import {
  ContentSectionWrapper,
  CareerSectionTextWrapper,
  SecondaryTitleWrapper,
  FilterLabelWrapper,
  FilterSection,
  CareerCardSectionWrapper,
  CareerCardInnerWrapper,
  SearchBlogWrapper,
  ResponsiveWrapper,
  NotFound,
} from "./careerStyle";
import { StaticImage } from "gatsby-plugin-image";
import Pagination from "../pagination";
import { SingleSectionWrapper } from "../../styles/homePageStyle";
import Loader from "../loader";
import { handleArrowBtn } from "../pagination/pageFunction";

export default function CareerContent() {
  const [filterShow, setFilterShow] = React.useState(false);
  const [jobArray, setJobArray] = React.useState([]);
  const [roleType, setRoleType] = React.useState([]);
  const [department, setDepartment] = React.useState([]);
  const [filterObj, setFilterObj] = React.useState({
    job_role_type: "",
    job_location: "",
    job_department: "",
  });
  const [jobList, setJobList] = React.useState([]);
  // const [filterKey, setFilterKey] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [pagination, setpagination] = React.useState({
    page: 1,
    pageCount: 1,
    pageSize: 0,
    total: 0,
  });

  const mapHandle = (x) => {
    const tempArr = [];
    const obj = {
      label: x.attributes.title,
      value: x.id,
    };
    tempArr.push(obj);
    return obj;
  };
  const jobLocation = async () => {
    const url = "job-locations?sort=rank:asc";
    const newData = await getMediaDatas(url);
    const { status, body } = newData;
    if (status === 200) {
      // let tempArr = [];
      // let arrData;
      const arrData =
        body.data.length > 0 ? body.data.map((x) => mapHandle(x)) : [];
      setJobArray(arrData);
    } else {
      setJobArray([]);
    }
  };

  const roleTypeJobs = async () => {
    const url = "job-role-types?sort=rank:asc";
    const newData = await getMediaDatas(url);
    const { status, body } = newData;
    if (status === 200) {
      // let tempArr = [];
      // let arrData;
      const arrData =
        body.data.length > 0 ? body.data.map((x) => mapHandle(x)) : [];
      // body.data.map((x) => {
      //   let obj = {
      //     label: x.attributes.title,
      //     value: x.id,
      //   };
      //   tempArr.push(obj);
      //   return "";
      // });
      setRoleType(arrData);
    } else {
      setRoleType([]);
    }
  };

  const departmentJobs = async () => {
    const url = "job-departments?sort=rank:asc";
    const newData = await getMediaDatas(url);
    const { status, body } = newData;
    if (status === 200) {
      // let tempArr = [];
      // let arrData;
      const arrData =
        body.data.length > 0 ? body.data.map((x) => mapHandle(x)) : [];
      // body.data.map((x) => {
      //   let obj = {
      //     label: x.attributes.title,
      //     value: x.id,
      //   };
      //   tempArr.push(obj);
      //   return "";
      // });
      setDepartment(arrData);
    } else {
      setDepartment([]);
    }
  };

  useEffect(() => {
    jobLocation();
    departmentJobs();
    roleTypeJobs();
    // jobListFun();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClick = useCallback(() => {
    setFilterShow((show) => !show);
  });

  const jobListFun = useCallback(async () => {
    const url = `jobs?populate=*&pagination[page]=${
      pagination.page
    }&sort=rank:asc
    ${
      filterObj.job_role_type.toString().length > 0
        ? `&filters[job_role_type][id][$containsi]=${filterObj.job_role_type}`
        : ""
    }
    ${
      filterObj.job_department.toString().length > 0
        ? `&filters[job_department][id][$containsi]=${filterObj.job_department}`
        : ""
    }
    ${
      filterObj.job_location.toString().length > 0
        ? `&filters[job_location][id][$containsi]=${filterObj.job_location}`
        : ""
    }

    `;
    setLoading(true);
    const newData = await getMediaDatas(url);
    const { status, body } = newData;
    if (status === 200) {
      const { data, meta } = body;
      setJobList(data);
      setpagination({ ...pagination, ...meta.pagination });
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    jobListFun();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterObj]);

  const handleFilterObj = useCallback(
    (value, name) => {
      setFilterObj({ ...filterObj, [name]: value });
      // setFilterKey(name);
    },
    [filterObj, setFilterObj]
  );
  const generateDropdownOnChange = useCallback(
    (name) => {
      return (e) => {
        handleFilterObj(e.value, name);
      };
    },
    [handleFilterObj]
  );

  return (
    <ContentSectionWrapper>
      <ResponsiveWrapper>
        <CareerSectionTextWrapper>
          <SecondaryTitleWrapper>
            Browse
            <span>Open Positions</span>
          </SecondaryTitleWrapper>
        </CareerSectionTextWrapper>
        <SearchBlogWrapper onClick={handleClick}>
          <StaticImage alt="menu icon" src="../../images/career/menuIcon.png" />
        </SearchBlogWrapper>
      </ResponsiveWrapper>
      <FilterSection filterShow={filterShow}>
        <div>
          <FilterLabelWrapper>Filter by Location</FilterLabelWrapper>
          <Dropdown
            placeholder="Choose Location"
            options={jobArray}
            onChange={generateDropdownOnChange("job_location")}
            value={filterObj.job_location}
          />
        </div>
        <div>
          <FilterLabelWrapper>Filter by Department</FilterLabelWrapper>
          <Dropdown
            placeholder="Select Department"
            options={department}
            value={filterObj.job_department}
            onChange={generateDropdownOnChange("job_department")}
          />
        </div>
        <div>
          <FilterLabelWrapper>Filter by Roletype</FilterLabelWrapper>
          <Dropdown
            placeholder="Select Role"
            options={roleType}
            value={filterObj.job_role_type}
            onChange={generateDropdownOnChange("job_role_type")}
          />
        </div>
      </FilterSection>

      {!loading ? (
        jobList.length > 0 ? (
          <CareerCardSectionWrapper>
            <CareerCardInnerWrapper>
              {jobList.length > 0 &&
                jobList.map((careerData) => (
                  <CareerCard
                    key={careerData.attributes.Slug}
                    CardTotalData={careerData}
                    apiPath="career"
                  />
                ))}
            </CareerCardInnerWrapper>
          </CareerCardSectionWrapper>
        ) : (
          <NotFound>
            <b>Loading</b>
          </NotFound>
        )
      ) : (
        <Loader />
      )}
      {jobList.length > 0 && (
        <SingleSectionWrapper>
          <Pagination
            pageData={pagination}
            currentPage={pagination?.page}
            totalPages={pagination?.pageCount}
            handleBtns={handleArrowBtn}
            stateUpdate={setpagination}
            triggerSuccess={jobListFun}
          />
        </SingleSectionWrapper>
      )}
    </ContentSectionWrapper>
  );
}
