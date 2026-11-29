import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { Section, InfoBanner } from "@/components/ui";
import Icon from "@/components/Icon";
import { GUIDES } from "@/lib/student-guides";

export const metadata: Metadata = { title: "Student Resources" };

const ACADEMIC_CALENDAR = "https://www.dvc.edu/academics/academic-calendar";

const cardClass =
  "group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_12px_40px_-12px_rgba(16,24,40,0.25)]";

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        icon="book"
        title="Student Resources"
        description="Practical guides for life at Diablo Valley College — registering for classes, Canvas and InSite, F-1 status, and planning your transfer."
      />

      <Section title="Guides">
        <div className="grid gap-5 md:grid-cols-2">
          {/* One card per guide in src/lib/student-guides.ts */}
          {GUIDES.map((g) => (
            <Link key={g.slug} href={`/resources/${g.slug}`} className={cardClass}>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                <Icon name={g.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{g.title}</h3>
              <p className="mt-1 flex-1 text-sm text-muted">{g.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Read the guide
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}

          {/* Dates change every term, so we link to DVC's official calendar instead of copying it */}
          <a href={ACADEMIC_CALENDAR} target="_blank" rel="noopener noreferrer" className={cardClass}>
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
              <Icon name="compass" className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-base font-semibold">Academic Calendar</h3>
            <p className="mt-1 flex-1 text-sm text-muted">
              Start and end of term, registration dates, drop deadlines, and holidays — on DVC&apos;s official site.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
              Open calendar ↗
            </span>
          </a>
        </div>
      </Section>

      <Section title="Transfer">
        {/* Main: KSA's own planner */}
        <div className="rounded-2xl border border-primary/30 bg-primary-soft p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">Built by KSA</p>
            <h3 className="mt-1 text-lg font-semibold">DVC Transfer</h3>
            <p className="mt-1 text-sm text-muted">
              Browse the courses you can actually take at DVC, see their prerequisites, and plan
              your semesters toward transfer — all in one place.
            </p>
          </div>
          <a
            href="https://www.dvctransfer.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover sm:mt-0"
          >
            Visit dvctransfer.com
            <Icon name="arrow" className="h-5 w-5" />
          </a>
        </div>

        {/* Secondary: the official statewide database */}
        <div className="mt-4 rounded-2xl border border-border bg-surface p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p className="text-sm text-muted">
            <span className="font-semibold text-foreground">Also check ASSIST.org</span> — California&apos;s
            official database of which community college courses count at each UC and CSU. Use it to
            double-check your plan.
          </p>
          <a
            href="https://assist.org"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block shrink-0 text-sm font-semibold text-primary underline sm:mt-0"
          >
            Open ASSIST ↗
          </a>
        </div>
      </Section>

      <Section>
        <InfoBanner>
          Looking for clinics, school insurance, or emergency info? It now has its own page:{" "}
          <Link href="/health" className="font-semibold text-primary underline">
            Health &amp; Medical Resources
          </Link>
          .
        </InfoBanner>
      </Section>

      <Section>
        <InfoBanner>
          Can&apos;t find what you&apos;re looking for? Let the KSA board know and we&apos;ll add it.
        </InfoBanner>
      </Section>
    </>
  );
}