/**
 * POST /api/apply — a student applies to an opportunity (with optional resume).
 * Runs on the server, so the Notion token never reaches the browser.
 * We re-check every field here: anyone can send data to this address directly.
 */
import { NextResponse } from "next/server";
import { createApplication, getPublishedOpportunity } from "@/lib/opportunities";
import {
  RESUME_MAX_BYTES,
  RESUME_MIME_TYPES,
  YEAR_OPTIONS,
} from "@/lib/opportunity-options";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NOTION_ID_RE = /^[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}$/i;

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData(); // multipart, because it can include a file
  } catch {
    return fail("Invalid request.");
  }

  // Honeypot: a hidden field people never see. Bots fill it → pretend success, save nothing.
  const honeypot = form.get("website");
  if (typeof honeypot === "string" && honeypot.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const str = (key: string, max: number) => {
    const v = form.get(key);
    return typeof v === "string" ? v.trim().slice(0, max) : "";
  };

  const input = {
    opportunityId: str("opportunityId", 64),
    name: str("name", 100),
    email: str("email", 200),
    year: str("year", 30),
    major: str("major", 100),
    message: str("message", 2000),
  };

  if (!NOTION_ID_RE.test(input.opportunityId)) return fail("Invalid opportunity.");
  if (!input.name || !input.major) return fail("Please fill in all required fields.");
  if (!EMAIL_RE.test(input.email)) return fail("Please enter a valid email.");
  if (!(YEAR_OPTIONS as readonly string[]).includes(input.year)) {
    return fail("Please choose your year.");
  }

  // The opportunity must really exist, be ours, and be published.
  const opportunity = await getPublishedOpportunity(input.opportunityId);
  if (!opportunity) return fail("This opportunity is no longer available.", 404);
  if (opportunity.applyType !== "Form") return fail("Please apply on the organization's site.");

  // Resume: an empty file input arrives as a 0-byte File, so treat that as "none".
  const raw = form.get("resume");
  const resume = raw instanceof File && raw.size > 0 ? raw : undefined;

  if (opportunity.resume === "Required" && !resume) {
    return fail("A resume is required for this opportunity.");
  }
  if (resume && opportunity.resume !== "Not needed") {
    if (resume.size > RESUME_MAX_BYTES) return fail("Resume must be 4 MB or smaller.");
    if (!RESUME_MIME_TYPES.includes(resume.type)) {
      return fail("Resume must be a PDF or Word file.");
    }
  }

  try {
    await createApplication({
      ...input,
      resume: opportunity.resume === "Not needed" ? undefined : resume,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[apply] Notion save failed:", err); // shows in the server logs
    return fail("Something went wrong. Please try again later.", 500);
  }
}
