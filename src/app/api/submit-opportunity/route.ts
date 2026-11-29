/**
 * POST /api/submit-opportunity — an organization posts an opportunity.
 * Saved to Notion as a HIDDEN draft (Published unchecked) until KSA approves it.
 */
import { NextResponse } from "next/server";
import { createOpportunitySubmission } from "@/lib/opportunities";
import {
  APPLY_TYPES,
  OPPORTUNITY_CATEGORIES,
  RESUME_OPTIONS,
} from "@/lib/opportunity-options";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/; // what <input type="date"> sends

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

function isWebLink(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.");
  }

  // Honeypot (see /api/apply)
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

  // "Biology, Pre-Health" → ["Biology", "Pre-Health"]. Splitting on commas also
  // matters because Notion tag names can't contain commas. Max 5 tags.
  const fields = str(body.fields, 300)
    .split(",")
    .map((f) => f.trim().slice(0, 50))
    .filter(Boolean)
    .slice(0, 5);

  const deadline = str(body.deadline, 10);

  const input = {
    title: str(body.title, 150),
    organization: str(body.organization, 150),
    contactName: str(body.contactName, 100),
    contactEmail: str(body.contactEmail, 200),
    category: str(body.category, 50),
    fields,
    location: str(body.location, 200),
    description: str(body.description, 4000),
    timeCommitment: str(body.timeCommitment, 200),
    requirements: str(body.requirements, 4000),
    applyType: str(body.applyType, 30),
    applyLink: str(body.applyLink, 500),
    resume: str(body.resume, 30) || "Optional",
    deadline: deadline && DATE_RE.test(deadline) ? deadline : null,
  };

  if (!input.title || !input.organization || !input.contactName || !input.description) {
    return fail("Please fill in all required fields.");
  }
  if (!EMAIL_RE.test(input.contactEmail)) return fail("Please enter a valid contact email.");
  if (!(OPPORTUNITY_CATEGORIES as readonly string[]).includes(input.category)) {
    return fail("Please choose a type.");
  }
  if (!(APPLY_TYPES as readonly string[]).includes(input.applyType)) {
    return fail("Please choose how students should apply.");
  }
  if (!(RESUME_OPTIONS as readonly string[]).includes(input.resume)) {
    return fail("Please choose whether a resume is needed.");
  }
  if (input.applyLink && !isWebLink(input.applyLink)) {
    return fail("Please enter a full link starting with https://");
  }
  if (input.applyType === "External Link" && !input.applyLink) {
    return fail("Please add the application link.");
  }

  try {
    await createOpportunitySubmission(input);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[submit-opportunity] Notion save failed:", err);
    return fail("Something went wrong. Please try again later.", 500);
  }
}