"use client";

import { useState, type FormEvent } from "react";
import {
  APPLY_TYPES,
  OPPORTUNITY_CATEGORIES,
  RESUME_OPTIONS,
} from "@/lib/opportunity-options";

type Status = "idle" | "sending" | "done" | "error";

const input =
  "mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary";
const label = "block text-sm font-medium";

/** Form for ORGANIZATIONS. Sends to /api/submit-opportunity → Notion (hidden until approved). */
export default function PostOpportunityForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  // Remember the apply type so the link box shows only when it's needed.
  const [applyType, setApplyType] = useState<string>("Form");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const res = await fetch("/api/submit-opportunity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Submission failed. Please try again.");
      setStatus("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Submission failed.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-border bg-primary-soft p-6">
        <p className="font-semibold">Thank you! Your opportunity was submitted.</p>
        <p className="mt-1 text-sm text-muted">
          Our team will review it and reach out by email once it&apos;s posted.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <fieldset className="space-y-4">
        <legend className="mb-1 text-lg font-semibold">About your organization</legend>
        <label className={label}>
          Organization name *
          <input name="organization" required maxLength={150} autoComplete="organization" className={input} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>
            Contact person *
            <input name="contactName" required maxLength={100} autoComplete="name" className={input} />
          </label>
          <label className={label}>
            Contact email *
            <input name="contactEmail" type="email" required maxLength={200} autoComplete="email" className={input} />
          </label>
        </div>
      </fieldset>
      <fieldset className="space-y-4">
        <legend className="mb-1 text-lg font-semibold">About the opportunity</legend>
        <label className={label}>
          Title *
          <input name="title" required maxLength={150} placeholder="e.g. Weekend Food Bank Volunteer" className={input} />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>
            Type *
            <select name="category" required defaultValue="" className={input}>
              <option value="" disabled>
                Choose…
              </option>
              {OPPORTUNITY_CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className={label}>
            Related majors / fields
            <input name="fields" maxLength={300} placeholder="e.g. Biology, Pre-Health" className={input} />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>
            Location
            <input name="location" maxLength={200} placeholder="e.g. Pleasant Hill / Remote" className={input} />
          </label>
          <label className={label}>
            Time commitment
            <input name="timeCommitment" maxLength={200} placeholder="e.g. 4 hrs/week" className={input} />
          </label>
        </div>

        <label className={label}>
          Description *
          <textarea name="description" required rows={5} maxLength={4000} className={input} />
        </label>

        <label className={label}>
          Requirements
          <textarea
            name="requirements"
            rows={3}
            maxLength={4000}
            placeholder="e.g. 18+, TB test, 3-month commitment"
            className={input}
          />
        </label>

        <label className={label}>
          Application deadline
          <input name="deadline" type="date" className={input} />
        </label>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="mb-1 text-lg font-semibold">How should students apply?</legend>
        {APPLY_TYPES.map((t) => (
          <label key={t} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="applyType"
              value={t}
              checked={applyType === t}
              onChange={() => setApplyType(t)}
            />
            {t === "Form"
              ? "Through the KSA website (we collect applications for you)"
              : "On our own website (we'll give you the link)"}
          </label>
        ))}

        {applyType === "External Link" ? (
          <label className={label}>
            Application link *
            <input name="applyLink" type="url" required maxLength={500} placeholder="https://" className={input} />
          </label>
        ) : (
          <label className={label}>
            Do applicants need a resume?
            <select name="resume" defaultValue="Optional" className={input}>
              {RESUME_OPTIONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
        )}
      </fieldset>

      {/* Honeypot: hidden from people; bots fill it in */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {errorMsg && (
        <p role="alert" className="text-sm text-accent">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-50"
      >
        {status === "sending" ? "Submitting…" : "Submit for review"}
      </button>
    </form>
  );
}