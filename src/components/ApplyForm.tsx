"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { Opportunity } from "@/lib/opportunities";
import {
  RESUME_ACCEPT,
  RESUME_MAX_BYTES,
  YEAR_OPTIONS,
} from "@/lib/opportunity-options";

type Status = "idle" | "sending" | "done" | "error";

const input =
  "mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary";

/** Pop-up application form. Sends answers + resume to /api/apply, which saves to Notion. */
export default function ApplyForm({
  opportunity,
  onClose,
}: {
  opportunity: Opportunity;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const resumeRequired = opportunity.resume === "Required";
  const resumeShown = opportunity.resume !== "Not needed";

  // Close with the Escape key, like most pop-ups.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // stop the browser's full-page reload
    setErrorMsg("");

    // FormData collects every <input name="..."> — including the resume file.
    const data = new FormData(e.currentTarget);
    data.set("opportunityId", opportunity.id);

    // Check the file size here first, so students don't wait for a slow upload to fail.
    const resume = data.get("resume");
    if (resume instanceof File && resume.size > RESUME_MAX_BYTES) {
      setErrorMsg("Resume must be 4 MB or smaller. Try saving it as a PDF.");
      return;
    }

    setStatus("sending");
    try {
      // No Content-Type header on purpose: the browser sets the right one for files.
      const res = await fetch("/api/apply", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Submission failed. Please try again.");
      setStatus("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Submission failed.");
      setStatus("error");
    }
  }

  return (
    // Dark backdrop; clicking it closes the form
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()} // clicks inside should NOT close it
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Apply to</p>
            <h2 id="apply-title" className="text-lg font-semibold">
              {opportunity.title}
            </h2>
            {opportunity.organization && (
              <p className="text-sm text-muted">{opportunity.organization}</p>
            )}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="text-xl text-muted">
            ✕
          </button>
        </div>

        {status === "done" ? (
          <div className="space-y-4">
            <p className="rounded-xl bg-primary-soft p-4 text-sm">
              Thanks! Your application was received. The KSA team will follow up by email.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm font-medium">
              Full name *
              <input name="name" required maxLength={100} autoComplete="name" className={input} />
            </label>

            <label className="block text-sm font-medium">
              Email *
              <input name="email" type="email" required maxLength={200} autoComplete="email" className={input} />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Year *
                <select name="year" required defaultValue="" className={input}>
                  <option value="" disabled>
                    Choose…
                  </option>
                  {YEAR_OPTIONS.map((y) => (
                    <option key={y}>{y}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium">
                Major *
                <input name="major" required maxLength={100} className={input} />
              </label>
            </div>

            {resumeShown && (
              <label className="block text-sm font-medium">
                Resume {resumeRequired ? "*" : "(optional)"}
                <input
                  name="resume"
                  type="file"
                  accept={RESUME_ACCEPT}
                  required={resumeRequired}
                  className={`${input} file:mr-3 file:rounded-lg file:border-0 file:bg-surface-2 file:px-3 file:py-1 file:text-sm`}
                />
                <span className="mt-1 block text-xs font-normal text-muted">
                  PDF or Word, up to 4 MB.
                </span>
              </label>
            )}

            <label className="block text-sm font-medium">
              Why are you interested?
              <textarea name="message" rows={4} maxLength={2000} className={input} />
            </label>

            {/* Honeypot: hidden from people; bots fill it in. See /api/apply. */}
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
              {status === "sending" ? "Submitting…" : "Submit application"}
            </button>
            <p className="text-center text-xs text-muted">
              Your information goes to the KSA board to process your application.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
