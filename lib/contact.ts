export const enquiryTypes = [
  "Business website",
  "Custom web application or dashboard",
  "Frontend development",
  "Website maintenance",
  "Application security enquiry",
  "Freelance or agency collaboration",
  "Employment opportunity",
  "UI/UX and graphic design",
  "Other",
] as const;

// Cached pages can still submit the previous options during a deployment.
const legacyEnquiryTypes = ["Website", "Graphic design", "Photography", "Something else"];

export function isEnquiryType(value: string): boolean {
  return enquiryTypes.some(type => type === value) || legacyEnquiryTypes.includes(value);
}
