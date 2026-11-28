/**
 * Student Resources guides (Diablo Valley College)
 * -----------------------------------------------------------
 * All guide TEXT lives here. Each guide becomes its own page at
 * /resources/<slug> automatically (see src/app/resources/[slug]/page.tsx).
 *
 * To edit a guide: change the text below and save. No layout code needed.
 * To add a guide: copy one object in GUIDES, give it a new slug, and fill it in.
 *
 * Sources: dvc.edu and 4cd.edu official pages (linked in each guide).
 * Rules change — re-check the official links each semester and update
 * `lastReviewed`.
 */
import type { IconName } from "@/components/Icon";

export type GuideLink = { label: string; href: string };

/** A screenshot stored in public/guides/. width/height = the file's real pixel size. */
export type GuideImage = { src: string; alt: string; width: number; height: number };

/** A step is plain text, or text + a screenshot shown under it. */
export type GuideStep = string | { text: string; image: GuideImage };

export type GuideSection = {
  title: string;
  steps?: GuideStep[]; // numbered, do-in-order instructions
  bullets?: string[]; // unordered tips or rules
  note?: string; // highlighted reminder
};

export type Guide = {
  slug: string; // the URL part: /resources/<slug>
  title: string;
  icon: IconName;
  summary: string; // one line for the card on /resources
  intro: string; // shown under the page title
  sections: GuideSection[];
  contact?: { title: string; lines: string[] };
  links: GuideLink[]; // official pages
  lastReviewed: string; // YYYY-MM-DD
};

// Screenshot helper: shot("file.png", "what it shows", width, height)
const shot = (file: string, alt: string, width: number, height: number): GuideImage => ({
  src: `/guides/${file}`,
  alt,
  width,
  height,
});

export const GUIDES: Guide[] = [
      {
    slug: "registration",
    title: "Course Registration",
    icon: "book",
    summary: "Find your registration date, sign up for classes, use the waitlist, and add or drop.",
    intro:
      "Everything about signing up for classes at DVC happens in InSite, the district's student portal. Here is the whole process, start to finish.",
    sections: [
      {
        title: "Before you register",
        steps: [
          "Get your InSite login. You receive it after your DVC application is accepted.",
          "Check when you can register. The Important Dates list on the InSite login page shows when each student group starts, and the Registration tile inside InSite shows your own date and time.",
          "New to DVC? Take COUNS 095NC/096 with a counselor to build your first education plan.",
        ],
      },
      {
        title: "Step 1 — Plan your classes (Education Plan)",
        steps: [
          {
            text: "Log in to InSite and open the Education Plan tile.",
            image: shot("insite-home-education-plan.png", "InSite home screen with the Education Plan tile highlighted", 1530, 1592),
          },
          {
            text: "Choose Education Plan (Create, View and Modify your Education Plan).",
            image: shot("edplan-menu-education-plan.png", "Education Plan menu with the Education Plan option highlighted", 1500, 1078),
          },
          {
            text: "Type a course into the Course search box at the top right, for example MATH-192.",
            image: shot("edplan-course-search.png", "Plan & Schedule page with the course search box highlighted", 1842, 1562),
          },
          {
            text: "Read the Requisites (this is where prerequisites are listed), then click Add Course to Plan.",
            image: shot("edplan-add-course.png", "Course search result for MATH-192 with the Add Course to Plan button", 1370, 806),
          },
          {
            text: "Pick the term you want to take it (1), then click Add Course to Plan (2). Repeat for each course.",
            image: shot("edplan-select-term.png", "Course Details pop-up with the term menu and Add Course to Plan button", 1188, 1052),
          },
        ],
      },
      {
        title: "Step 2 — Register (Register & Drop)",
        steps: [
          {
            text: "Go back to the Education Plan tile and choose Register & Drop.",
            image: shot("edplan-menu-register-drop.png", "Education Plan menu with Register & Drop highlighted", 1502, 1064),
          },
          {
            text: "On the Schedule tab: (1) choose the right term, (2) open View other sections to pick the section (day, time, instructor) you want, (3) click Register — or Waitlist if the class is full.",
            image: shot("register-section-waitlist.png", "Schedule tab showing a planned section with a conflict warning and a Waitlist button", 702, 1580),
          },
          "Check your schedule to confirm every class says Registered (or Waitlisted).",
        ],
        note: "A red \"Conflicting section\" warning means two classes overlap in time. Pick a different section before you register.",
      },
      {
        title: "Shortcut — let the Schedule Builder find times for you",
        steps: [
          {
            text: "Open the Schedule Builder and choose your term. (A future term may say \"Planning only\" until registration opens.)",
            image: shot("builder-select-term.png", "Schedule Builder welcome page with the term list", 1410, 1334),
          },
          {
            text: "Add courses with Select Course, or click My Education Plan to bring in the courses you planned in Step 1.",
            image: shot("builder-select-courses.png", "Select Courses screen with the course search box and Import from My Education Plan", 1882, 924),
          },
          {
            text: "When all your courses are listed, click Generate Schedules.",
            image: shot("builder-generate.png", "Two courses listed with the Generate Schedules button highlighted", 1966, 1146),
          },
          {
            text: "Use the arrows to compare the schedule options on the calendar. When you like one, click Continue.",
            image: shot("builder-result.png", "A generated schedule result shown on a weekly calendar with the Continue button", 1962, 1416),
          },
          {
            text: "Review the Draft Schedule (each class shows Enroll), then click Continue to finish.",
            image: shot("builder-draft.png", "Draft Schedule table with the Continue button highlighted", 1960, 1480),
          },
        ],
        note: "Online registration is open 24 hours a day. You can register until midnight the day before a class begins.",
      },
      {
        title: "Prerequisites",
        bullets: [
          "Many courses require another course first (a prerequisite). Check the course description in the class schedule or catalog before you plan.",
          "Took the prerequisite at another college? Admissions & Records can approve it as equivalent.",
          "If it can't be approved, you can ask for a prerequisite challenge form by emailing admissions@dvc.edu. Faculty and the department chair review it.",
          "Plan ahead with dvctransfer.com: it shows DVC courses with their prerequisites so you can order your semesters.",
        ],
      },
      {
        title: "Class is full? Use the waitlist",
        steps: [
          "If a class is full, join its waitlist in InSite (if waitlist space is open).",
          "Track it under Manage My Waitlist.",
          "When the instructor gives you permission, you get an InSite notification and an email to your InSite email account.",
          "Register for the class from InSite after you receive permission.",
        ],
        note: "Permission notices go only to your InSite student email. Check it often, or forward it to an email you read.",
      },
      {
        title: "Adding a class after it starts (late add)",
        bullets: [
          "Ask the instructor for permission to add.",
          "Once authorized, you'll get an InSite notice and email. You can add starting on the first day of class, not before.",
          "Late adds are only possible during the add period (usually the first week, or the add period for late-start classes).",
        ],
      },
      {
        title: "Dropping a class",
        bullets: [
          "Drop online in InSite under Register and Drop, or in person at Admissions & Records with a completed Schedule Request form and photo ID. Fax requests are not accepted.",
          "Check the academic calendar for the last day to drop without a \"W\" on your transcript.",
          "F-1 international students: talk to the International Students Office before dropping below 12 units.",
        ],
      },
    ],
    contact: {
      title: "Admissions & Records",
      lines: ["admissions@dvc.edu", "(925) 685-1310"],
    },
    links: [
      { label: "DVC: Register for classes", href: "https://www.dvc.edu/admissions/register-classes" },
      { label: "DVC: Educational plan", href: "https://www.dvc.edu/admissions/register-classes/educational-plan" },
      { label: "DVC: Step-by-step how-to guides (PDF)", href: "https://www.dvc.edu/how-guides-student-success" },
      { label: "DVC: Prerequisites", href: "https://dvc.edu/academics/policies/prerequisites.html" },
      { label: "DVC: Academic calendar", href: "https://www.dvc.edu/academics/academic-calendar" },
      { label: "4CD: Late registration", href: "https://www.4cd.edu/latereg/" },
    ],
    lastReviewed: "2026-11-28",
  },
    {
    slug: "canvas-insite",
    title: "Canvas & InSite",
    icon: "pen",
    summary: "Log in, find your courses, check your student email, and get tech help.",
    intro:
      "InSite is your student portal (registration, email, grades, payments). Canvas is where your classes live (assignments, grades, announcements). Both use the same login.",
    sections: [
      {
        title: "Log in to InSite",
        steps: [
          {
            text: "Go to 4cd.edu/insite and click Login here. On your phone, you can use the InSite app instead.",
            image: shot("insite-login.png", "InSite web page with the Login here button circled", 1990, 1624),
          },
          {
            text: "Choose Student.",
            image: shot("insite-profile-student.png", "Profile picker with Student highlighted", 1144, 652),
          },
          "Sign in with your InSite username and password. Forgot them? Use Lookup Username or Forgot Password on the login page.",
        ],
      },
      {
        title: "What's on the InSite home screen",
        bullets: [
          "Each tile opens a tool: Email, Canvas, Education Plan (plan and register), Grades-Transcripts, Payment, Academic Calendar, and more.",
          "Use it to register, see your schedule (My Schedule), pay fees, check grades, and read your student email.",
        ],
      },
      {
        title: "Your InSite student email",
        bullets: [
          "The college sends official messages to your InSite email, including waitlist permissions.",
          "Open it from the Email tile in InSite. Check it often, or set up forwarding to an email you read every day.",
        ],
      },
      {
        title: "Canvas: your online classroom",
        steps: [
          {
            text: "Log in to InSite and click the Canvas tile. (Or go to dvc.instructure.com and sign in with your InSite username and password.)",
            image: shot("insite-home-canvas.png", "InSite home screen with the Canvas tile highlighted", 1486, 1586),
          },
          "Download the Canvas Student app to get notifications on your phone.",
          "Your courses appear in Canvas automatically after you register in InSite. Drops are removed automatically too.",
        ],
      },
      {
        title: "Don't see your course in Canvas?",
        bullets: [
          "Your instructor may not have published the course yet. Email your instructor.",
          "Still missing after the course starts? Email help@4cd.edu.",
        ],
      },
      {
        title: "Tips for doing well in Canvas",
        bullets: [
          "Turn on notifications so you never miss an announcement or due date.",
          "Check your Canvas Inbox regularly for messages from instructors and classmates.",
          "New to Canvas? Self-enroll in DVC's free Canvas Expert Badge course for a quick tour.",
        ],
      },
    ],
    contact: {
      title: "Tech help",
      lines: [
        "InSite / login: helpdesk@4cd.edu · (925) 229-6888",
        "Canvas (24/7): (844) 303-5586, or Help in Canvas's left menu",
      ],
    },
    links: [
      { label: "InSite login", href: "https://www.4cd.edu/insite/" },
      { label: "Canvas login (DVC)", href: "https://dvc.instructure.com" },
      { label: "DVC: Canvas support for students", href: "https://dvc.edu/academics/online-programs/online-learning-dvc/canvas-support" },
      { label: "DVC: Step-by-step how-to guides (PDF)", href: "https://www.dvc.edu/how-guides-student-success" },
    ],
    lastReviewed: "2026-11-28",
  },
    {
    slug: "international",
    title: "International Students (F-1)",
    icon: "users",
    summary: "Arrival, keeping your F-1 status, travel signatures, and transferring out.",
    intro:
      "DVC's International Students Office (ISO) handles your I-20, F-1 status, and immigration questions. This is a quick overview — always confirm with an ISO advisor (DSO), because immigration rules can change.",
    sections: [
      {
        title: "When you first arrive",
        steps: [
          "Enter the U.S. no earlier than 30 days before the program start date on your I-20.",
          "Report your arrival: submit the ISO Reporting Your Arrival form with copies of your I-94 and F-1 visa. (Your F-1 visa is in your passport — it is not your I-20.)",
          "Attend the mandatory in-person F-1 Check-in Day before classes begin. Details are in your acceptance emails.",
          "Add your local U.S. address in InSite under Settings so your I-20 can be registered.",
        ],
      },
      {
        title: "Keep your F-1 status every semester",
        bullets: [
          "Take at least 12 units each term, and at least 9 of those must be in-person or partially online (hybrid).",
          "Talk to an ISO advisor BEFORE dropping below 12 units, for any reason. An unapproved drop can put you out of status right away.",
          "Moved? Update your address in InSite within 10 days and submit the ISO Change of Address form. P.O. boxes are not accepted.",
          "Do not work off campus without authorization. Check with an ISO advisor first.",
          "Keep your passport valid the whole time you are in the U.S.",
        ],
      },
      {
        title: "Traveling outside the U.S.",
        bullets: [
          "To re-enter, you need: a valid passport, a valid F-1 visa, your I-20 with a travel signature dated within the last year, and proof of enrollment (class schedule or transcript).",
          "Request a travel signature with the ISO I-20 Request Form. Allow 3–5 business days.",
        ],
        note: "Plan travel signatures early — don't wait until the week you fly.",
      },
      {
        title: "Transferring to another school",
        bullets: [
          "Submit the SEVIS I-20 Transfer Request form with a PDF of your acceptance letter.",
          "Your new program must start within 5 months of your last DVC term (or your OPT end date).",
          "Leaving DVC for good, or leaving the U.S. with no plan to return? Tell an ISO advisor.",
        ],
      },
    ],
    contact: {
      title: "International Students Office (ISO)",
      lines: [
        "iso@dvc.edu · (925) 969-2196",
        "Pleasant Hill: Student Services Center, Room 264",
        "Mon–Thu 9:00–5:00, Fri 9:00–3:00",
      ],
    },
    links: [
      { label: "DVC: International Student Services", href: "https://www.dvc.edu/student-services/international-student-services" },
      { label: "DVC: Maintaining F-1 status", href: "https://www.dvc.edu/student-services/international-student-services/resources/maintaining-f-1-status" },
      { label: "DVC: Forms for current international students", href: "https://www.dvc.edu/student-services/international-student-services/forms-international-students" },
      { label: "DVC: International FAQ", href: "https://www.dvc.edu/student-services/international-student-services/international-faq" },
    ],
    lastReviewed: "2026-11-28",
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}