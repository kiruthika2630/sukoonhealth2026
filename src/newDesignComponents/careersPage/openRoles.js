import React, { useCallback, useEffect, useMemo, useState } from "react";

import { getMediaDatas } from "../../api";
import Loader from "../../components/loader";
import { previewRoles, previewDepartments, previewLocations, previewEmployment } from "./previewRoles";
import {
  FilterBlock,
  FilterPill,
  FilterPills,
  FilterRow,
  FilterRowLabel,
  OpenRolesHeader,
  OpenRolesEyebrow,
  OpenRolesInner,
  OpenRolesSection,
  OpenRolesSub,
  OpenRolesTitle,
  RoleCard,
  RoleCardArrow,
  RoleDept,
  RoleMeta,
  RolesEmpty,
  RolesGrid,
  RolesLoading,
  RoleTitle,
} from "./styles";

const ALL_VALUE = "";
// Enable sample vacancies in production only for a client demo.
// Set GATSBY_CAREERS_DEMO=true before running `gatsby build`.
const isDesignPreview = () =>
  process.env.NODE_ENV === "development" ||
  process.env.GATSBY_CAREERS_DEMO === "true";
const previewOptions = (values) => values.map(value => ({ label: value, value }));

const getStrapiTitle = (item) =>
  item?.attributes?.title ?? item?.title ?? "";

const getRelationTitle = (relation) => {
  if (!relation) return "";

  if (Array.isArray(relation)) {
    return getStrapiTitle(relation[0]);
  }

  const data = relation.data;
  if (data) {
    const entry = Array.isArray(data) ? data[0] : data;
    return getStrapiTitle(entry?.attributes ? entry.attributes : entry);
  }

  return getStrapiTitle(relation.attributes ? relation.attributes : relation);
};

const mapOption = (item) => ({
  label: getStrapiTitle(item),
  value: String(item?.id ?? ""),
});

const mapFilterOptions = (response) =>
  response?.status === 200 && response.body?.data?.length
    ? response.body.data.map(mapOption).filter((option) => option.label)
    : [];

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 22s7-5.6 7-12a7 7 0 1 0-14 0c0 6.4 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FilterGroup({ label, options, value, onChange, allLabel = "All" }) {
  return (
    <FilterRow role="group" aria-label={label}>
      <FilterRowLabel>{label}</FilterRowLabel>
      <FilterPills>
        <FilterPill
          type="button"
          $active={value === ALL_VALUE}
          aria-pressed={value === ALL_VALUE}
          onClick={() => onChange(ALL_VALUE)}
        >
          {allLabel}
        </FilterPill>
        {options.map((option) => (
          <FilterPill
            key={option.value}
            type="button"
            $active={value === option.value}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </FilterPill>
        ))}
      </FilterPills>
    </FilterRow>
  );
}

export default function CareersOpenRoles() {
  const [departments, setDepartments] = useState([]);
  const [locations, setLocations] = useState([]);
  const [roleTypes, setRoleTypes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filters, setFilters] = useState({
    job_department: ALL_VALUE,
    job_location: ALL_VALUE,
    job_role_type: ALL_VALUE,
  });

  useEffect(() => {
    let cancelled = false;

    const loadFilterOptions = async () => {
      if (isDesignPreview()) {
        setDepartments(previewOptions(previewDepartments));
        setLocations(previewOptions(previewLocations));
        setRoleTypes(previewOptions(previewEmployment));
        return;
      }
      try {
        const [deptRes, locRes, roleRes] = await Promise.all([
          getMediaDatas("job-departments?sort=rank:asc"),
          getMediaDatas("job-locations?sort=rank:asc"),
          getMediaDatas("job-role-types?sort=rank:asc"),
        ]);

        if (cancelled) return;

        setDepartments(mapFilterOptions(deptRes));
        setLocations(mapFilterOptions(locRes));
        setRoleTypes(mapFilterOptions(roleRes));
      } catch {
        if (cancelled) return;
        setDepartments([]);
        setLocations([]);
        setRoleTypes([]);
      }
    };

    loadFilterOptions();
    return () => {
      cancelled = true;
    };
  }, []);

  const fetchJobs = useCallback(async () => {
    if (isDesignPreview()) {
      const matches = previewRoles.filter(job => Object.entries(filters).every(
        ([key, value]) => !value || job[key].title === value
      ));
      setJobs(matches);
      setTotal(matches.length);
      setLoading(false);
      setError(false);
      return;
    }
    const query = [
      "jobs?populate=*",
      "pagination[page]=1",
      "pagination[pageSize]=100",
      "sort=rank:asc",
    ];

    if (filters.job_department) {
      query.push(
        `filters[job_department][id][$eq]=${encodeURIComponent(filters.job_department)}`
      );
    }
    if (filters.job_location) {
      query.push(
        `filters[job_location][id][$eq]=${encodeURIComponent(filters.job_location)}`
      );
    }
    if (filters.job_role_type) {
      query.push(
        `filters[job_role_type][id][$eq]=${encodeURIComponent(filters.job_role_type)}`
      );
    }

    setLoading(true);
    setError(false);
    try {
      const response = await getMediaDatas(query.join("&"));
      if (response?.status === 200) {
        setJobs(response.body?.data || []);
        setTotal(response.body?.meta?.pagination?.total || 0);
      } else {
        setError(true);
        setJobs([]);
        setTotal(0);
      }
    } catch {
      setError(true);
      setJobs([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const setFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const subtitle = useMemo(() => {
    const count = total || jobs.length;
    if (!count) {
      return "Explore openings across clinical, operations and growth teams.";
    }
    return `${count} role${count === 1 ? "" : "s"} open across clinical, operations and growth teams.`;
  }, [jobs.length, total]);

  return (
    <OpenRolesSection id="open-roles" aria-label="Open roles">
      <OpenRolesInner
      >
        <OpenRolesHeader>
          <OpenRolesEyebrow>Open roles</OpenRolesEyebrow>
          <OpenRolesTitle>
            Join us in building the future{" "}<br className="careers-heading-break" />of mental healthcare.
          </OpenRolesTitle>
          <OpenRolesSub>{subtitle}</OpenRolesSub>
        </OpenRolesHeader>

        <FilterBlock>
          <FilterGroup
            label="Department"
            options={departments}
            value={filters.job_department}
            onChange={(value) => setFilter("job_department", value)}
          />
          <FilterGroup
            label="Location"
            allLabel="All Cities"
            options={locations}
            value={filters.job_location}
            onChange={(value) => setFilter("job_location", value)}
          />
          <FilterGroup
            label="Employment Type"
            options={roleTypes}
            value={filters.job_role_type}
            onChange={(value) => setFilter("job_role_type", value)}
          />
        </FilterBlock>

        {loading ? (
          <RolesLoading>
            <Loader />
          </RolesLoading>
        ) : jobs.length > 0 ? (
          <RolesGrid aria-label="Job opportunities">
            {jobs.map((job) => {
              const attrs = job.attributes || job;
              const department = getRelationTitle(attrs.job_department);
              const location = getRelationTitle(attrs.job_location);
              const employment = getRelationTitle(attrs.job_role_type);
              const slug = attrs.Slug || attrs.slug || job.id;
              const title = getStrapiTitle(attrs);

              return (
                <RoleCard key={slug} href={`mailto:careers@sukoonhealth.in?subject=${encodeURIComponent(`Application for ${title} — ${location}`)}`} aria-label={`Apply for ${title} in ${location}`}>
                  <RoleCardArrow aria-hidden="true">
                    <ArrowUpRightIcon />
                  </RoleCardArrow>
                  {department ? <RoleDept>{department}</RoleDept> : null}
                  <RoleTitle>{title}</RoleTitle>
                  <RoleMeta>
                    <PinIcon />
                    <span>
                      {[location, employment].filter(Boolean).join(" · ")}
                    </span>
                  </RoleMeta>
                  <span className="careers-small" style={{ marginTop: 16, color: "#3F7268" }}>Apply</span>
                </RoleCard>
              );
            })}
          </RolesGrid>
        ) : (
          <RolesEmpty role="status">
            {error ? <>We couldn&apos;t load current openings. Please try again later or <a href="mailto:careers@sukoonhealth.in">email our careers team</a>.</> : "No open roles match these filters."}
          </RolesEmpty>
        )}
      </OpenRolesInner>
    </OpenRolesSection>
  );
}
