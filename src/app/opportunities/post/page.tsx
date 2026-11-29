import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { Section } from "@/components/ui";
import PostOpportunityForm from "@/components/PostOpportunityForm";

export const metadata: Metadata = { title: "Partner with KSA" };

export default function PostOpportunityPage() {
  return (
    <>
      <PageHeader
        icon="users"
        eyebrow="Partner with KSA"
        title="Post an Opportunity"
        description="Share a volunteer, internship, research, or campus opportunity with our students. Our team reviews every submission before it goes live, usually within a few days."
      />
      <Section>
        <div className="mx-auto max-w-2xl">
          <Link href="/opportunities" className="text-sm text-muted hover:text-primary">
            ← Back to Opportunities
          </Link>
          <div className="mt-6">
            <PostOpportunityForm />
          </div>
        </div>
      </Section>
    </>
  );
}