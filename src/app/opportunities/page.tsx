import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { Section, InfoBanner } from "@/components/ui";
import OpportunityBoard from "@/components/OpportunityBoard";
import { getOpportunities } from "@/lib/opportunities";

export const metadata: Metadata = { title: "Opportunities" };

// Re-check Notion at most every 5 minutes, so new posts appear without a redeploy
// while visitors still get a fast, cached page (Notion allows ~3 requests/second).
export const revalidate = 300;

export default async function OpportunitiesPage() {
  const opportunities = await getOpportunities();

  return (
    <>
      <PageHeader
        icon="compass"
        title="Opportunities"
        description="Volunteer programs, internships, research, and campus activities — all in one place. Filter by type, read the details, and apply."
      />

      <Section title="Find Your Next Opportunity">
        <OpportunityBoard opportunities={opportunities} />
      </Section>

      <Section>
        <div className="rounded-2xl border border-border bg-surface p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h2 className="text-lg font-semibold">Are you an organization?</h2>
            <p className="mt-1 text-sm text-muted">
              Share a volunteer, internship, or research opportunity with our
              students. We review every post before it goes live.
            </p>
          </div>
          <Link
            href="/opportunities/post"
            className="mt-4 inline-flex shrink-0 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover sm:mt-0"
          >
            Partner with KSA
          </Link>
        </div>
      </Section>

      <Section>
        <InfoBanner>
          Availability, eligibility, and requirements can change. Please confirm
          details with each organization. KSA does not guarantee placement.
        </InfoBanner>
      </Section>
    </>
  );
}
