/**
 * Opportunities ↔ Notion (server only — never import this from a "use client" file)
 * -----------------------------------------------------------
 * Same style as the healthcare code in notion.ts: plain fetch calls to the
 * Notion API, no extra packages.
 *
 *   READ   getOpportunities()            Opportunities DB → /opportunities page
 *   WRITE  createApplication()           student applies (+ resume) → Applications DB
 *   WRITE  createOpportunitySubmission() organization posts → Opportunities DB (hidden)
 *
 * Env vars (set in .env.local and in the hosting dashboard):
 *   NOTION_TOKEN                 integration token (secret!)
 *   NOTION_OPPORTUNITIES_DB_ID   Opportunities database ID
 *   NOTION_APPLICATIONS_DB_ID    Applications database ID
 */

import {
  OPPORTUNITY_CATEGORIES,
  RESUME_OPTIONS,
  type OpportunityCategory,
  type ResumeOption,
} from "@/lib/opportunity-options";

/**
 * ⚠️ Column names in the Notion databases. They must match EXACTLY.
 * If a database uses different names, change ONLY the right-hand side.
 */
const OPP = {
  name: "Name of opportunities",
  organization: "Organization",
  category: "Category",
  field: "Field",
  location: "Location",
  description: "Description",
  timeCommitment: "Time Commitment",
  requirements: "Requirements",
  applyType: "Apply Type",
  applyLink: "Apply Link",
  moreInfo: "More Info",
  resume: "Resume",
  contactName: "Contact Name",
  contactEmail: "Contact Email",
  deadline: "Deadline",
  published: "Published",
} as const;

const APP = {
  name: "Name",
  email: "Email",
  year: "Year",
  major: "Major",
  message: "Message",
  resume: "Resume",
  opportunity: "Opportunity",
} as const;

export type Opportunity = {
  id: string;
  title: string;
  organization: string;
  category: OpportunityCategory | "Other";
  fields: string[];
  location?: string;
  description?: string;
  timeCommitment?: string;
  requirements?: string;
  applyType: "Form" | "External Link";
  applyLink?: string;
  moreInfo?: string; // e.g. "/volunteer/cei" or an outside page
  resume: ResumeOption;
  contactEmail?: string;
  deadline?: string; // YYYY-MM-DD
};

export type ApplicationInput = {
  opportunityId: string;
  name: string;
  email: string;
  year: string;
  major: string;
  message: string;
  resume?: File;
};

export type OpportunitySubmission = {
  title: string;
  organization: string;
  contactName: string;
  contactEmail: string;
  category: string;
  fields: string[];
  location: string;
  description: string;
  timeCommitment: string;
  requirements: string;
  applyType: string;
  applyLink: string;
  resume: string;
  deadline: string | null;
};

/* ------------------------------------------------------------------ */
/* Notion API basics                                                   */
/* ------------------------------------------------------------------ */

const NOTION_VERSION = "2025-09-03";
const API = "https://api.notion.com/v1";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type NotionProps = Record<string, any>;

function getToken(): string {
  const token = process.env.NOTION_TOKEN;
  if (!token) throw new Error("NOTION_TOKEN is missing");
  return token;
}

function getDbId(name: "NOTION_OPPORTUNITIES_DB_ID" | "NOTION_APPLICATIONS_DB_ID") {
  const id = process.env[name];
  if (!id) throw new Error(`${name} is missing`);
  return id;
}

async function notionFetch(path: string, init: RequestInit = {}) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${getToken()}`,
      "Notion-Version": NOTION_VERSION,
      // File uploads send FormData, which sets its own Content-Type.
      ...(init.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...init.headers,
    },
  });
  if (!res.ok) {
    // Notion explains what went wrong in the body (e.g. a misspelled column).
    const detail = await res.text().catch(() => "");
    throw new Error(`Notion ${path} failed (${res.status}): ${detail.slice(0, 300)}`);
  }
  return res.json();
}

/**
 * Since API version 2025-09-03 the rows live in a "data source" inside each
 * database. We keep the easy-to-find database ID in env and look this up once.
 */
const dataSourceCache = new Map<string, string>();

async function getDataSourceId(databaseId: string): Promise<string> {
  const cached = dataSourceCache.get(databaseId);
  if (cached) return cached;
  const db = await notionFetch(`/databases/${databaseId}`);
  const id = db?.data_sources?.[0]?.id;
  if (!id) throw new Error("No data source found. Is the database shared with the integration?");
  dataSourceCache.set(databaseId, id);
  return id;
}

/* --- small readers for Notion property shapes ---------------------- */

const plain = (arr: { plain_text: string }[] | undefined) =>
  (arr ?? []).map((t) => t.plain_text).join("").trim();

function readText(p: NotionProps | undefined): string | undefined {
  if (!p) return undefined;
  const out =
    p.type === "title" ? plain(p.title)
    : p.type === "rich_text" ? plain(p.rich_text)
    : p.type === "url" ? p.url
    : p.type === "email" ? p.email
    : p.type === "select" ? p.select?.name
    : p.type === "status" ? p.status?.name
    : undefined;
  return out ? String(out).trim() || undefined : undefined;
}

function readMulti(p: NotionProps | undefined): string[] {
  return p?.type === "multi_select"
    ? p.multi_select.map((o: { name: string }) => o.name)
    : [];
}

function readDate(p: NotionProps | undefined): string | undefined {
  return p?.type === "date" ? (p.date?.start ?? undefined) : undefined;
}

function readCheckbox(p: NotionProps | undefined): boolean {
  return p?.type === "checkbox" ? Boolean(p.checkbox) : false;
}

/** Notion wants text wrapped like this. Long text is split into 2000-char pieces. */
function richText(value: string) {
  const pieces = value.match(/[\s\S]{1,2000}/g) ?? [];
  return { rich_text: pieces.map((content) => ({ type: "text", text: { content } })) };
}

/* ------------------------------------------------------------------ */
/* READ                                                                */
/* ------------------------------------------------------------------ */

function mapRowToOpportunity(page: {
  id: string;
  properties: NotionProps;
}): Opportunity | null {
  const props = page.properties;
  const title = readText(props[OPP.name]);
  if (!title) return null; // skip rows with no title

  const category = readText(props[OPP.category]);
  const resume = readText(props[OPP.resume]);

  return {
    id: page.id,
    title,
    organization: readText(props[OPP.organization]) ?? "",
    category: (OPPORTUNITY_CATEGORIES as readonly string[]).includes(category ?? "")
      ? (category as OpportunityCategory)
      : "Other",
    fields: readMulti(props[OPP.field]),
    location: readText(props[OPP.location]),
    description: readText(props[OPP.description]),
    timeCommitment: readText(props[OPP.timeCommitment]),
    requirements: readText(props[OPP.requirements]),
    applyType: readText(props[OPP.applyType]) === "External Link" ? "External Link" : "Form",
    applyLink: readText(props[OPP.applyLink]),
    moreInfo: readText(props[OPP.moreInfo]),
    resume: (RESUME_OPTIONS as readonly string[]).includes(resume ?? "")
      ? (resume as ResumeOption)
      : "Optional",
    contactEmail: readText(props[OPP.contactEmail]),
    deadline: readDate(props[OPP.deadline]),
  };
}

/**
 * Published opportunities, newest first.
 * Never throws: if Notion is unreachable or not set up, it logs a warning and
 * returns an empty list so the rest of the site still works.
 */
export async function getOpportunities(): Promise<Opportunity[]> {
  try {
    const dataSourceId = await getDataSourceId(getDbId("NOTION_OPPORTUNITIES_DB_ID"));
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rows: any[] = [];
    let cursor: string | undefined;

    do {
      const data = await notionFetch(`/data_sources/${dataSourceId}/query`, {
        method: "POST",
        body: JSON.stringify({
          page_size: 100,
          // Only checked rows go live: the team can draft safely in Notion.
          filter: { property: OPP.published, checkbox: { equals: true } },
          sorts: [{ timestamp: "created_time", direction: "descending" }],
          ...(cursor ? { start_cursor: cursor } : {}),
        }),
      });
      rows.push(...data.results);
      cursor = data.has_more ? data.next_cursor : undefined;
    } while (cursor);

    return rows
      .map(mapRowToOpportunity)
      .filter((o): o is Opportunity => o !== null);
  } catch (err) {
    console.warn("[notion] Could not load opportunities:", err);
    return [];
  }
}

/**
 * Looks up one opportunity and confirms it is a PUBLISHED row of OUR
 * Opportunities database. Stops someone from sending a made-up ID.
 */
export async function getPublishedOpportunity(id: string): Promise<Opportunity | null> {
  try {
    const dataSourceId = await getDataSourceId(getDbId("NOTION_OPPORTUNITIES_DB_ID"));
    const page = await notionFetch(`/pages/${id}`);
    const sameDb =
      page?.parent?.data_source_id?.replace(/-/g, "") === dataSourceId.replace(/-/g, "");
    if (!sameDb || page.in_trash || !readCheckbox(page.properties?.[OPP.published])) {
      return null;
    }
    return mapRowToOpportunity(page);
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ */
/* WRITE                                                               */
/* ------------------------------------------------------------------ */

/**
 * Uploads a file to Notion in 2 steps and returns its upload ID:
 *   1) create an upload slot   2) send the file into it
 * The ID must be attached to a page within 1 hour, which we do right away.
 */
async function uploadFile(file: File): Promise<string> {
  const slot = await notionFetch("/file_uploads", {
    method: "POST",
    body: JSON.stringify({ filename: file.name, content_type: file.type }),
  });

  const form = new FormData();
  form.append("file", file, file.name);
  const sent = await notionFetch(`/file_uploads/${slot.id}/send`, {
    method: "POST",
    body: form,
  });
  if (sent.status !== "uploaded") throw new Error(`Upload status: ${sent.status}`);
  return slot.id;
}

/** Saves one student application as a new row in the Applications DB. */
export async function createApplication(input: ApplicationInput): Promise<void> {
  const dataSourceId = await getDataSourceId(getDbId("NOTION_APPLICATIONS_DB_ID"));
  const resumeUploadId = input.resume ? await uploadFile(input.resume) : null;

  await notionFetch("/pages", {
    method: "POST",
    body: JSON.stringify({
      parent: { type: "data_source_id", data_source_id: dataSourceId },
      properties: {
        [APP.name]: { title: [{ text: { content: input.name } }] },
        [APP.email]: { email: input.email },
        [APP.year]: { select: { name: input.year } },
        [APP.major]: richText(input.major),
        [APP.message]: richText(input.message),
        // Relation: in Notion, each opportunity lists everyone who applied.
        [APP.opportunity]: { relation: [{ id: input.opportunityId }] },
        ...(resumeUploadId && input.resume
          ? {
              [APP.resume]: {
                files: [
                  {
                    type: "file_upload",
                    file_upload: { id: resumeUploadId },
                    name: input.resume.name.slice(0, 100),
                  },
                ],
              },
            }
          : {}),
      },
    }),
  });
}

/**
 * Saves an organization's submission as a HIDDEN row (Published unchecked).
 * The KSA team reviews it in Notion and checks "Published" to approve.
 */
export async function createOpportunitySubmission(input: OpportunitySubmission): Promise<void> {
  const dataSourceId = await getDataSourceId(getDbId("NOTION_OPPORTUNITIES_DB_ID"));

  await notionFetch("/pages", {
    method: "POST",
    body: JSON.stringify({
      parent: { type: "data_source_id", data_source_id: dataSourceId },
      properties: {
        [OPP.name]: { title: [{ text: { content: input.title } }] },
        [OPP.organization]: richText(input.organization),
        [OPP.contactName]: richText(input.contactName),
        [OPP.contactEmail]: { email: input.contactEmail },
        [OPP.category]: { select: { name: input.category } },
        [OPP.field]: { multi_select: input.fields.map((name) => ({ name })) },
        [OPP.location]: richText(input.location),
        [OPP.description]: richText(input.description),
        [OPP.timeCommitment]: richText(input.timeCommitment),
        [OPP.requirements]: richText(input.requirements),
        [OPP.applyType]: { select: { name: input.applyType } },
        [OPP.applyLink]: { url: input.applyLink || null },
        [OPP.resume]: { select: { name: input.resume } },
        [OPP.deadline]: { date: input.deadline ? { start: input.deadline } : null },
        [OPP.published]: { checkbox: false }, // hidden until KSA approves
      },
    }),
  });
}
