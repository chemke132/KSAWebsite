"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ComingSoon } from "@/components/ui";
import ApplyForm from "@/components/ApplyForm";
import type { Opportunity } from "@/lib/opportunities";
import { OPPORTUNITY_CATEGORIES, type OpportunityCategory } from "@/lib/opportunity-options";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function OpportunityBoard({
  opportunities,
}: {
  opportunities: Opportunity[];
}) {
  const [category, setCategory] = useState<OpportunityCategory | "All">("All");
  const [query, setQuery] = useState("");
  const [applyingTo, setApplyingTo] = useState<Opportunity | null>(null);

  // Re-filter only when the list, chip, or search text changes.
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return opportunities.filter((o) => {
      if (category !== "All" && o.category !== category) return false;
      if (
        q &&
        !o.title.toLowerCase().includes(q) &&
        !o.organization.toLowerCase().includes(q) &&
        !o.fields.some((f) => f.toLowerCase().includes(q))
      )
        return false;
      return true;
    });
  }, [opportunities, category, query]);

  const countFor = (c: OpportunityCategory) =>
    opportunities.filter((o) => o.category === c).length;

  return (
    <div>
      <label htmlFor="opp-search" className="sr-only">
        Search by title, organization, or major
      </label>
      <input
        id="opp-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by title, organization, or major"
        className={`mb-4 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm placeholder:text-muted ${focusRing}`}
      />

      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter by type">
        <Chip active={category === "All"} onClick={() => setCategory("All")}>
          All ({opportunities.length})
        </Chip>
        {OPPORTUNITY_CATEGORIES.map((c) => (
          <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
            {c} ({countFor(c)})
          </Chip>
        ))}
      </div>

      <p className="mb-4 text-sm text-muted" aria-live="polite">
        {results.length} {results.length === 1 ? "opportunity" : "opportunities"}
      </p>

      {results.length === 0 ? (
        <ComingSoon
          note={
            opportunities.length === 0
              ? "No opportunities have been posted yet. Check back soon."
              : "Nothing matches these filters yet. Try another type or search."
          }
        />
      ) : (
        <ul className="grid gap-5 md:grid-cols-2">
          {results.map((o) => (
            <li key={o.id}>
              <OpportunityCard opportunity={o} onApply={() => setApplyingTo(o)} />
            </li>
          ))}
        </ul>
      )}

      {applyingTo && (
        <ApplyForm opportunity={applyingTo} onClose={() => setApplyingTo(null)} />
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-sm transition-colors ${focusRing} ${
        active
          ? "border-primary bg-primary-soft font-semibold text-primary"
          : "border-border bg-surface text-muted hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

function OpportunityCard({
  opportunity: o,
  onApply,
}: {
  opportunity: Opportunity;
  onApply: () => void;
}) {
  const [open, setOpen] = useState(false);
  const hasDetails = Boolean(o.description || o.requirements || o.contactEmail);
  // Internal links (start with "/") stay on our site; others open in a new tab.
  const moreInfoIsInternal = o.moreInfo?.startsWith("/");

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
          {o.category}
        </span>
        {o.deadline && (
          <span className="text-xs text-muted">
            Apply by{" "}
            {new Date(`${o.deadline}T00:00:00`).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        )}
      </div>

      <h3 className="text-lg font-semibold">{o.title}</h3>
      {o.organization && <p className="mt-1 text-sm font-medium text-muted">{o.organization}</p>}

      <dl className="mt-3 space-y-1 text-sm text-muted">
        {o.location && (
          <div>
            <dt className="sr-only">Location</dt>
            <dd>📍 {o.location}</dd>
          </div>
        )}
        {o.timeCommitment && (
          <div>
            <dt className="sr-only">Time commitment</dt>
            <dd>⏱ {o.timeCommitment}</dd>
          </div>
        )}
      </dl>

      {o.fields.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Related majors">
          {o.fields.map((f) => (
            <li key={f} className="rounded-md bg-surface-2 px-2 py-0.5 text-xs">
              {f}
            </li>
          ))}
        </ul>
      )}

      {/* Details stay folded so cards remain short and easy to scan */}
      {open && (
        <div className="mt-4 space-y-3 border-t border-border pt-4 text-sm">
          {o.description && <p className="whitespace-pre-line">{o.description}</p>}
          {o.requirements && (
            <div>
              <h4 className="font-semibold">Requirements</h4>
              <p className="mt-1 whitespace-pre-line text-muted">{o.requirements}</p>
            </div>
          )}
          {o.contactEmail && (
            <p className="text-muted">
              Questions?{" "}
              <a className="text-primary underline" href={`mailto:${o.contactEmail}`}>
                {o.contactEmail}
              </a>
            </p>
          )}
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
        {o.applyType === "External Link" && o.applyLink ? (
          <a
            href={o.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover ${focusRing}`}
          >
            Apply on their site ↗
          </a>
        ) : (
          <button
            type="button"
            onClick={onApply}
            className={`rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover ${focusRing}`}
          >
            Apply
          </button>
        )}

        {hasDetails && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className={`rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:bg-surface-2 ${focusRing}`}
          >
            {open ? "Show less" : "Details"}
          </button>
        )}

        {o.moreInfo &&
          (moreInfoIsInternal ? (
            <Link href={o.moreInfo} className="text-sm font-semibold text-primary hover:underline">
              Learn more →
            </Link>
          ) : (
            <a
              href={o.moreInfo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-primary hover:underline"
            >
              Website ↗
            </a>
          ))}
      </div>
    </article>
  );
}
