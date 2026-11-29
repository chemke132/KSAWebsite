import type { IconName } from "@/components/Icon";

export const site = {
  name: "KSA",
  fullName: "Korean Student Association",
  college: "Diablo Valley College",
  tagline:
    "Resources, volunteering, and projects — all in one place for our KSA community.",
  credits: "Davin Kim & Rachel Sung & the KSA Web Team",
};

export type NavItem = {
  href: string;
  label: string;
  desc: string; // short description
  icon: IconName;
  tone: "primary" | "accent"; // alternating brand color for the card icon
};

/** Main sections — also used to render the home page category grid. */
export const categories: NavItem[] = [
  {
    href: "/resources",
    label: "Student Resources",
    desc: "Planner, Canvas & InSite guides, and transfer planning.",
    icon: "book",
    tone: "primary",
  },
  {
    href: "/opportunities",
    label: "Opportunities",
    desc: "Volunteer programs, internships, research, and campus activities.",
    icon: "compass",
    tone: "accent",
  },
  {
    href: "/showcase",
    label: "Showcase",
    desc: "Individual and group student projects, posted in journal form.",
    icon: "rocket",
    tone: "primary",
  },
  {
    href: "/health",
    label: "Health & Medical",
    desc: "Student-researched local clinics, school insurance tips, and emergency info.",
    icon: "pulse",
    tone: "accent",
  },
  {
    href: "/mentorship",
    label: "Mentorship",
    desc: "A program connecting mentors and mentees.",
    icon: "compass",
    tone: "accent",
  },
];
