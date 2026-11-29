/**
 * Choice lists for Opportunities, shared by the browser forms AND the server.
 * This file has no Notion code or secrets, so browser components can import it.
 *
 * ⚠️ Each list must match the select options in the Notion database EXACTLY
 * (spelling, capitals, spaces).
 */

/** Notion "Category" options. Each becomes a filter chip on /opportunities. */
export const OPPORTUNITY_CATEGORIES = [
  "Volunteer",
  "Community Service",
  "Internship",
  "Research",
  "Campus & Student Orgs",
  "Student Organization(club)",
] as const;
export type OpportunityCategory = (typeof OPPORTUNITY_CATEGORIES)[number];

/** Notion "Apply Type": apply through our form, or on the organization's site. */
export const APPLY_TYPES = ["Form", "External Link"] as const;

/** Notion "Resume": whether the apply form asks for a resume. Empty = Optional. */
export const RESUME_OPTIONS = ["Required", "Optional", "Not needed"] as const;
export type ResumeOption = (typeof RESUME_OPTIONS)[number];

/** Applications DB "Year" options. */
export const YEAR_OPTIONS = ["1st Year", "2nd Year", "3rd Year+", "Other"] as const;

/**
 * Resume upload limits.
 * 4 MB: Notion's free plan allows 5 MB per file, and Vercel's servers accept
 * request bodies up to about 4.5 MB, so 4 MB stays safely under both.
 */
export const RESUME_MAX_BYTES = 4 * 1024 * 1024;
export const RESUME_ACCEPT = ".pdf,.doc,.docx";
export const RESUME_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
