/**
 * One template for every guide: /resources/registration, /resources/canvas-insite, ...
 * The [slug] folder name means "this part of the URL is a variable".
 * The text comes from src/lib/student-guides.ts.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { Section, InfoBanner } from "@/components/ui";
import { GUIDES, getGuide, type GuideStep } from "@/lib/student-guides";

type Props = { params: Promise<{ slug: string }> };

// Build every guide page ahead of time, so they load instantly.
export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

// Any slug not in the list shows the 404 page.
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  return { title: guide ? `${guide.title} · Student Resources` : "Student Resources" };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <>
      <PageHeader
        icon={guide.icon}
        eyebrow="Student Resources · DVC"
        title={guide.title}
        description={guide.intro}
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          <Link href="/resources" className="text-sm text-muted hover:text-primary">
            ← All student resources
          </Link>

          <div className="mt-8 space-y-10">
            {guide.sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-semibold">{section.title}</h2>
                {section.titleKo && (
                  <p lang="ko" className="mt-1 text-sm font-medium text-muted">
                    {section.titleKo}
                  </p>
                )}

                {section.steps && (
                  <ol className="mt-4 space-y-3">
                    {section.steps.map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-white">
                          {i + 1}
                        </span>
                        <StepContent step={step} />
                      </li>
                    ))}
                  </ol>
                )}

                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed marker:text-primary">
                    {section.bullets.map((b, i) => (
                      <li key={i}>
                        <StepContent step={b} />
                      </li>
                    ))}
                  </ul>
                )}

                {section.note && (
                  <div className="mt-4">
                    <InfoBanner>
                      {section.note}
                      {section.noteKo && (
                        <span lang="ko" className="mt-1 block">
                          {section.noteKo}
                        </span>
                      )}
                    </InfoBanner>
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {guide.contact && (
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h2 className="text-base font-semibold">{guide.contact.title}</h2>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {guide.contact.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="text-base font-semibold">Official DVC pages</h2>
              <ul className="mt-2 space-y-1.5 text-sm">
                {guide.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline"
                    >
                      {l.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-8 text-xs text-muted">
            Written by KSA students from official DVC pages. Last reviewed {guide.lastReviewed}.
            Rules and dates can change, so always confirm on dvc.edu.
          </p>
        </div>
      </Section>
    </>
  );
}

/** One step or bullet: English, Korean right under it, then the screenshot (if any). */
function StepContent({ step }: { step: GuideStep }) {
  if (typeof step === "string") {
    return <span className="pt-0.5 text-sm leading-relaxed">{step}</span>;
  }
  const { text, ko, image } = step;
  return (
    <div className="min-w-0 flex-1 pt-0.5">
      <p className="text-sm leading-relaxed">{text}</p>
      {ko && (
        <p lang="ko" className="mt-1 text-sm leading-relaxed text-muted">
          {ko}
        </p>
      )}
      {image && (
        /* Click to open the full-size screenshot (useful on phones) */
        <a href={image.src} target="_blank" rel="noopener noreferrer" className="mt-3 block">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 768px) 640px, 100vw"
            className="h-auto max-h-[480px] w-auto max-w-full rounded-xl border border-border shadow-sm"
          />
        </a>
      )}
    </div>
  );
}