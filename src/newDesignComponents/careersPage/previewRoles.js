// Supplied reference roles displayed directly on the local careers page.
// Published builds continue to use CMS vacancies.
export const previewDepartments = ["Clinical", "Operations", "Brand & Marketing", "Finance", "Talent"];
export const previewLocations = ["Hyderabad", "Bangalore", "Delhi NCR", "Remote"];
export const previewEmployment = ["Full-time", "Part-time"];

export const previewRoles = [
  ["Consultant Psychiatrist", "Clinical", "Hyderabad", "Full-time"],
  ["Clinical Psychologist", "Clinical", "Bangalore", "Full-time"],
  ["Senior Counsellor", "Clinical", "Delhi NCR", "Full-time"],
  ["Art & Movement Therapist", "Clinical", "Hyderabad", "Full-time"],
  ["Occupational Therapist", "Clinical", "Bangalore", "Full-time"],
  ["Psychiatric Nurse", "Clinical", "Delhi NCR", "Full-time"],
  ["Talent Acquisition Lead", "Talent", "Hyderabad", "Full-time"],
  ["Performance Marketing Manager", "Brand & Marketing", "Delhi NCR", "Full-time"],
  ["Finance Controller", "Finance", "Hyderabad", "Full-time"],
  ["Hospital Operations Manager", "Operations", "Bangalore", "Full-time"],
].map(([title, department, location, employment], index) => ({
  id: `preview-${index}`,
  title,
  job_department: { title: department },
  job_location: { title: location },
  job_role_type: { title: employment },
}));
