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

/**
 * A step is plain text, or an object with:
 *   text  = English (always shown)
 *   ko    = Korean, shown right under the English (optional)
 *   image = screenshot shown under the text (optional)
 */
export type GuideStep = string | { text: string; ko?: string; image?: GuideImage };

export type GuideSection = {
  title: string;
  titleKo?: string; // Korean title shown next to the English one
  steps?: GuideStep[]; // numbered, do-in-order instructions
  bullets?: GuideStep[]; // unordered tips or rules (same format as steps)
  note?: string; // highlighted reminder
  noteKo?: string; // Korean version of the note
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
    summary: "Build your education plan, register for classes, join a waitlist, and add or drop.",
    intro:
      "Everything about signing up for classes at DVC happens in InSite, the district's student portal. Tip: build your Education Plan before your registration time opens, so you can register in minutes when it does.",
    sections: [
      {
        title: "Before you register",
        titleKo: "등록 전에",
        steps: [
          {
            text: "Get your InSite login. You receive it after your DVC application is accepted.",
            ko: "InSite 로그인 정보를 받아요. DVC 지원서가 승인되면 받을 수 있어요.",
          },
          {
            text: "Check when you can register. The Important Dates list on the InSite login page shows when each student group starts, and the Registration tile inside InSite shows your own date and time.",
            ko: "내 등록 날짜를 확인해요. InSite 로그인 화면의 Important Dates에 그룹별 시작일이 있고, 로그인 후 Registration 타일에서 내 날짜와 시간을 볼 수 있어요.",
          },
          {
            text: "New to DVC? Take COUNS 095NC/096 with a counselor to build your first education plan.",
            ko: "DVC가 처음이라면 COUNS 095NC/096을 듣고 카운슬러와 첫 Education Plan을 만들어요.",
          },
        ],
      },
      {
        title: "Step 1 — Make your Education Plan (so you can register fast)",
        titleKo: "1단계 — Education Plan 만들기 (빠른 수강신청을 위해)",
        steps: [
          {
            text: "Log in to InSite and open the Education Plan tile.",
            ko: "InSite에 로그인하고 Education Plan 타일을 눌러요.",
            image: shot("insite-home-education-plan.png", "InSite home screen with the Education Plan tile highlighted", 1530, 1592),
          },
          {
            text: "Choose Education Plan (Create, View and Modify your Education Plan).",
            ko: "Education Plan(계획 만들기·보기·수정)을 선택해요.",
            image: shot("edplan-menu-education-plan.png", "Education Plan menu with the Education Plan option highlighted", 1500, 1078),
          },
          {
            text: "Type a course into the Course search box at the top right, for example MATH-192.",
            ko: "오른쪽 위 Course 검색창에 과목을 입력해요. 예: MATH-192",
            image: shot("edplan-course-search.png", "Plan & Schedule page with the course search box highlighted", 1842, 1562),
          },
          {
            text: "Read the Requisites (this is where prerequisites are listed), then click Add Course to Plan.",
            ko: "Requisites(선수과목)를 확인하고 Add Course to Plan을 눌러요.",
            image: shot("edplan-add-course.png", "Course search result for MATH-192 with the Add Course to Plan button", 1370, 806),
          },
          {
            text: "Pick the term you want to take it (1), then click Add Course to Plan (2). Repeat for each course.",
            ko: "들을 학기를 고르고(1) Add Course to Plan을 눌러요(2). 과목마다 반복해요.",
            image: shot("edplan-select-term.png", "Course Details pop-up with the term menu and Add Course to Plan button", 1188, 1052),
          },
        ],
        note: "Do this before your registration date. When registration opens, your planned courses are ready to register in one place.",
        noteKo: "등록일 전에 미리 해두세요. 등록이 열리면 계획한 과목들을 한 곳에서 바로 신청할 수 있어요.",
      },
      {
        title: "Step 2 — Register for your classes",
        titleKo: "2단계 — 수강신청하기",
        steps: [
          {
            text: "Go back to the Education Plan tile and choose Register & Drop.",
            ko: "Education Plan 타일로 돌아가 Register & Drop을 선택해요.",
            image: shot("edplan-menu-register-drop.png", "Education Plan menu with Register & Drop highlighted", 1502, 1064),
          },
          {
            text: "Open the Schedule tab and choose the right term with the arrows.",
            ko: "Schedule 탭을 열고 화살표로 학기를 맞춰요.",
          },
          {
            text: "For each planned course, open View other sections and pick the section (day, time, instructor) you want.",
            ko: "과목마다 View other sections를 눌러 원하는 분반(요일, 시간, 교수)을 골라요.",
          },
          {
            text: "Click Register, then check that each class now says Registered.",
            ko: "Register를 누르고, 각 수업이 Registered로 바뀌었는지 확인해요.",
          },
        ],
        note: "A red \"Conflicting section\" warning means two classes overlap in time. Pick a different section before you register.",
        noteKo: "빨간색 \"Conflicting section\"은 두 수업 시간이 겹친다는 뜻이에요. 다른 분반을 골라 주세요.",
      },
      {
        title: "Shortcut — let the Schedule Builder find times for you",
        titleKo: "지름길 — Schedule Builder로 시간표 자동으로 짜기",
        steps: [
          {
            text: "Open the Schedule Builder and choose your term. (A future term may say \"Planning only\" until registration opens.)",
            ko: "Schedule Builder를 열고 학기를 골라요. (등록 전인 학기는 \"Planning only\"로 보일 수 있어요.)",
            image: shot("builder-select-term.png", "Schedule Builder welcome page with the term list", 1410, 1334),
          },
          {
            text: "Add courses with Select Course, or click My Education Plan to bring in the courses you planned in Step 1.",
            ko: "Select Course로 과목을 추가하거나, My Education Plan을 눌러 1단계에서 계획한 과목을 불러와요.",
            image: shot("builder-select-courses.png", "Select Courses screen with the course search box and Import from My Education Plan", 1882, 924),
          },
          {
            text: "When all your courses are listed, click Generate Schedules.",
            ko: "과목이 다 들어가면 Generate Schedules를 눌러요.",
            image: shot("builder-generate.png", "Two courses listed with the Generate Schedules button highlighted", 1966, 1146),
          },
          {
            text: "Use the arrows to compare the schedule options on the calendar. When you like one, click Continue.",
            ko: "화살표로 시간표 후보를 비교하고, 마음에 들면 Continue를 눌러요.",
            image: shot("builder-result.png", "A generated schedule result shown on a weekly calendar with the Continue button", 1962, 1416),
          },
          {
            text: "Review the Draft Schedule (each class shows Enroll), then click Continue to finish.",
            ko: "Draft Schedule(각 수업에 Enroll 표시)을 확인하고 Continue를 눌러 마무리해요.",
            image: shot("builder-draft.png", "Draft Schedule table with the Continue button highlighted", 1960, 1480),
          },
        ],
        note: "Online registration is open 24 hours a day. You can register until midnight the day before a class begins.",
        noteKo: "온라인 등록은 24시간 가능해요. 수업 시작 전날 자정까지 등록할 수 있어요.",
      },
      {
        title: "Prerequisites",
        titleKo: "선수과목",
        bullets: [
          {
            text: "Many courses require another course first (a prerequisite). Check the Requisites before you plan.",
            ko: "많은 과목은 먼저 들어야 하는 과목(선수과목)이 있어요. 계획 전에 Requisites를 확인하세요.",
          },
          {
            text: "Took the prerequisite at another college? Admissions & Records can approve it as equivalent.",
            ko: "다른 학교에서 선수과목을 들었다면 Admissions & Records에서 동등 과목으로 인정받을 수 있어요.",
          },
          {
            text: "If it can't be approved, you can ask for a prerequisite challenge form by emailing admissions@dvc.edu. Faculty and the department chair review it.",
            ko: "인정이 안 되면 admissions@dvc.edu로 이메일을 보내 prerequisite challenge 양식을 요청할 수 있어요. 교수와 학과장이 검토해요.",
          },
          {
            text: "Plan ahead with dvctransfer.com: it shows DVC courses with their prerequisites so you can order your semesters.",
            ko: "dvctransfer.com에서 과목별 선수과목을 보고 학기 순서를 미리 계획할 수 있어요.",
          },
        ],
      },
      {
        title: "Adding a class after it starts (late add)",
        titleKo: "수업 시작 후 추가하기 (Late add)",
        bullets: [
          {
            text: "Ask the instructor for permission to add.",
            ko: "교수님께 추가 허가를 요청해요.",
          },
          {
            text: "Once authorized, you'll get an InSite notice and email. You can add starting on the first day of class, not before.",
            ko: "허가되면 InSite 알림과 이메일이 와요. 추가는 수업 첫날부터 가능해요.",
          },
          {
            text: "Late adds are only possible during the add period (usually the first week, or the add period for late-start classes).",
            ko: "Late add는 추가 기간(보통 첫 주, 늦게 시작하는 수업은 해당 기간)에만 가능해요.",
          },
        ],
      },
      {
        title: "Dropping a class",
        titleKo: "수업 드랍하기",
        bullets: [
          {
            text: "Drop online in InSite under Register & Drop, or in person at Admissions & Records with a completed Schedule Request form and photo ID. Fax requests are not accepted.",
            ko: "InSite의 Register & Drop에서 온라인으로 드랍하거나, Schedule Request 양식과 사진 신분증을 들고 Admissions & Records에 직접 가요. 팩스는 안 받아요.",
          },
          {
            text: "Check the academic calendar for the last day to drop without a \"W\" on your transcript.",
            ko: "성적표에 \"W\" 없이 드랍할 수 있는 마감일을 학사 일정에서 확인하세요.",
          },
          {
            text: "F-1 international students: talk to the International Students Office before dropping below 12 units.",
            ko: "F-1 유학생은 12학점 아래로 드랍하기 전에 International Students Office와 꼭 상담하세요.",
          },
        ],
      },
      {
        title: "Class is full? Join the waitlist",
        titleKo: "수업이 꽉 찼나요? 웨이트리스트 걸기",
        steps: [
          {
            text: "In Register & Drop, open the Schedule tab: (1) choose the right term, (2) open View other sections to pick the section you want, (3) click Waitlist.",
            ko: "Register & Drop → Schedule 탭에서 (1) 학기를 맞추고 (2) View other sections로 원하는 분반을 고른 뒤 (3) Waitlist를 눌러요.",
            image: shot("register-section-waitlist.png", "Schedule tab with a full section showing the Waitlist button, numbered steps 1 to 3", 702, 1580),
          },
          {
            text: "Track your spot under Manage My Waitlist.",
            ko: "Manage My Waitlist에서 내 대기 순서를 확인해요.",
          },
          {
            text: "When the instructor gives you permission, you get an InSite notification and an email to your InSite email account.",
            ko: "교수님이 허가하면 InSite 알림과 InSite 이메일로 연락이 와요.",
          },
          {
            text: "Register for the class from InSite after you receive permission.",
            ko: "허가를 받은 뒤 InSite에서 직접 등록해요.",
          },
        ],
        note: "Permission notices go only to your InSite student email. Check it often, or forward it to an email you read.",
        noteKo: "허가 알림은 InSite 학생 이메일로만 와요. 자주 확인하거나, 평소 쓰는 이메일로 포워딩해 두세요.",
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
    summary: "Log in to InSite, know the important tiles, and find Canvas.",
    intro:
      "InSite is your student portal (registration, email, grades, payments). Canvas is where your classes live (assignments, grades, announcements). Both use the same login.",
    sections: [
      {
        title: "Log in to InSite",
        titleKo: "InSite 로그인하기",
        steps: [
          {
            text: "Go to 4cd.edu/insite and click Login here. On your phone, you can use the InSite app instead.",
            ko: "4cd.edu/insite에 들어가 Login here를 눌러요. 휴대폰에서는 InSite 앱을 써도 돼요.",
            image: shot("insite-login.png", "InSite web page with the Login here button circled", 1990, 1624),
          },
          {
            text: "Choose Student.",
            ko: "Student를 선택해요.",
            image: shot("insite-profile-student.png", "Profile picker with Student highlighted", 1144, 652),
          },
          {
            text: "Sign in with your InSite username and password. Forgot them? Use Lookup Username or Forgot Password on the login page.",
            ko: "InSite 아이디와 비밀번호로 로그인해요. 잊어버렸다면 로그인 화면의 Lookup Username이나 Forgot Password를 눌러요.",
          },
        ],
      },
      {
        title: "Important InSite tiles",
        titleKo: "꼭 알아야 할 InSite 타일",
        bullets: [
          {
            text: "Education Plan: plan your courses and register (Register & Drop).",
            ko: "Education Plan: 과목 계획을 짜고 수강신청(Register & Drop)을 해요.",
          },
          {
            text: "Registration: see your registration date and time.",
            ko: "Registration: 내 수강신청 날짜와 시간을 확인해요.",
          },
          {
            text: "Email: your official student email. Waitlist permissions and college notices arrive here, so check it often.",
            ko: "Email: 학교 공식 이메일이에요. 웨이트리스트 허가와 학교 공지가 여기로 오니까 자주 확인하세요.",
          },
          {
            text: "Canvas: opens your online classes.",
            ko: "Canvas: 온라인 수업 페이지로 들어가요.",
          },
          {
            text: "Grades-Transcripts: check your grades and order transcripts.",
            ko: "Grades-Transcripts: 성적을 확인하고 성적표를 신청해요.",
          },
          {
            text: "Payment: pay your fees.",
            ko: "Payment: 등록금과 수수료를 내요.",
          },
        ],
      },
      {
        title: "Find Canvas",
        titleKo: "Canvas 찾기",
        steps: [
          {
            text: "Log in to InSite and click the Canvas tile. (Or go to dvc.instructure.com and sign in with your InSite username and password.)",
            ko: "InSite에 로그인하고 Canvas 타일을 눌러요. (또는 dvc.instructure.com에 InSite 아이디와 비밀번호로 로그인해요.)",
            image: shot("insite-home-canvas.png", "InSite home screen with the Canvas tile highlighted", 1486, 1586),
          },
          {
            text: "Your courses appear in Canvas automatically after you register in InSite.",
            ko: "InSite에서 수강신청하면 Canvas에 수업이 자동으로 생겨요.",
          },
          {
            text: "Don't see a course? Your instructor may not have published it yet. Email your instructor, or help@4cd.edu if it's still missing after class starts.",
            ko: "수업이 안 보이면 교수님이 아직 공개하지 않은 거예요. 교수님께 이메일하고, 개강 후에도 없으면 help@4cd.edu로 연락하세요.",
          },
        ],
        note: "Download the Canvas Student app and turn on notifications so you never miss an announcement or due date.",
        noteKo: "Canvas Student 앱을 깔고 알림을 켜 두면 공지와 마감일을 놓치지 않아요.",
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
        titleKo: "처음 도착했을 때",
        steps: [
          {
            text: "Enter the U.S. no earlier than 30 days before the program start date on your I-20.",
            ko: "I-20에 적힌 프로그램 시작일 30일 전부터 미국에 입국할 수 있어요. 그보다 일찍은 안 돼요.",
          },
          {
            text: "Report your arrival: submit the ISO Reporting Your Arrival form with copies of your I-94 and F-1 visa. (Your F-1 visa is in your passport — it is not your I-20.)",
            ko: "도착 신고: ISO Reporting Your Arrival 양식에 I-94와 F-1 비자 사본을 첨부해 제출해요. (F-1 비자는 여권에 붙어 있는 거예요. I-20이 아니에요.)",
          },
          {
            text: "Attend the mandatory in-person F-1 Check-in Day before classes begin. Details are in your acceptance emails.",
            ko: "개강 전에 필수 대면 행사인 F-1 Check-in Day에 꼭 참석해요. 자세한 내용은 합격 이메일에 있어요.",
          },
          {
            text: "Add your local U.S. address in InSite under Settings so your I-20 can be registered.",
            ko: "I-20 등록을 위해 InSite의 Settings에 미국 현지 주소를 입력해요.",
          },
        ],
      },
      {
        title: "Keep your F-1 status every semester",
        titleKo: "매 학기 F-1 신분 유지하기",
        bullets: [
          {
            text: "Take at least 12 units each term, and at least 9 of those must be in-person or partially online (hybrid).",
            ko: "매 학기 최소 12학점을 들어야 하고, 그중 9학점 이상은 대면 또는 하이브리드 수업이어야 해요.",
          },
          {
            text: "Talk to an ISO advisor BEFORE dropping below 12 units, for any reason. An unapproved drop can put you out of status right away.",
            ko: "어떤 이유든 12학점 아래로 드랍하기 전에 반드시 ISO 어드바이저와 먼저 상담하세요. 승인 없이 드랍하면 바로 신분을 잃을 수 있어요.",
          },
          {
            text: "Moved? Update your address in InSite within 10 days and submit the ISO Change of Address form. P.O. boxes are not accepted.",
            ko: "이사했다면 10일 안에 InSite 주소를 바꾸고 ISO Change of Address 양식을 제출해요. 사서함(P.O. box)은 안 돼요.",
          },
          {
            text: "Do not work off campus without authorization. Check with an ISO advisor first.",
            ko: "허가 없이 학교 밖에서 일하면 안 돼요. 먼저 ISO 어드바이저에게 확인하세요.",
          },
          {
            text: "Keep your passport valid the whole time you are in the U.S.",
            ko: "미국에 있는 동안 여권 유효기간이 끊기지 않게 관리하세요.",
          },
        ],
      },
      {
        title: "Traveling outside the U.S.",
        titleKo: "미국 밖으로 여행할 때",
        bullets: [
          {
            text: "To re-enter, you need: a valid passport, a valid F-1 visa, your I-20 with a travel signature dated within the last year, and proof of enrollment (class schedule or transcript).",
            ko: "재입국하려면 유효한 여권, 유효한 F-1 비자, 1년 이내 travel signature가 있는 I-20, 재학 증명(시간표나 성적표)이 필요해요.",
          },
          {
            text: "Request a travel signature with the ISO I-20 Request Form. Allow 3–5 business days.",
            ko: "Travel signature는 ISO I-20 Request Form으로 신청해요. 영업일 기준 3–5일 걸려요.",
          },
        ],
        note: "Plan travel signatures early — don't wait until the week you fly.",
        noteKo: "Travel signature는 미리 받아 두세요. 출국하는 주까지 기다리지 마세요.",
      },
      {
        title: "Transferring to another school",
        titleKo: "다른 학교로 편입할 때",
        bullets: [
          {
            text: "Submit the SEVIS I-20 Transfer Request form with a PDF of your acceptance letter.",
            ko: "SEVIS I-20 Transfer Request 양식에 합격 통지서 PDF를 첨부해 제출해요.",
          },
          {
            text: "Your new program must start within 5 months of your last DVC term (or your OPT end date).",
            ko: "새 학교 프로그램은 DVC 마지막 학기(또는 OPT 종료일)로부터 5개월 안에 시작해야 해요.",
          },
          {
            text: "Leaving DVC for good, or leaving the U.S. with no plan to return? Tell an ISO advisor.",
            ko: "DVC를 완전히 떠나거나, 돌아올 계획 없이 미국을 떠난다면 ISO 어드바이저에게 꼭 알려주세요.",
          },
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