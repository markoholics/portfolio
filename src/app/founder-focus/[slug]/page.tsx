import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { founderFocusInterviews, getFounderFocusInterview } from "@/content/founder-focus";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return founderFocusInterviews.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const interview = getFounderFocusInterview(slug);
  if (!interview) return {};
  return {
    title: `${interview.founderName} | Founder Focus`,
    description: interview.headline,
    alternates: { canonical: `/founder-focus/${interview.slug}` },
  };
}

function personJsonLdFor(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url: absoluteUrl(path),
  };
}

function articleJsonLdFor(interview: NonNullable<ReturnType<typeof getFounderFocusInterview>>) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: interview.headline,
    author: { "@type": "Person", name: interview.founderName },
    datePublished: interview.publishedDate,
    url: absoluteUrl(`/founder-focus/${interview.slug}`),
    publisher: { "@type": "Organization", name: "Markoholics", url: SITE_URL },
  };
}

export default async function FounderFocusInterviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const interview = getFounderFocusInterview(slug);
  if (!interview) notFound();

  const shareUrl = absoluteUrl(`/founder-focus/${interview.slug}`);
  const shareText = encodeURIComponent(`${interview.founderName} on Founder Focus`);

  return (
    <div className="sn-page pt-28 md:pt-36 pb-24">
      <div className="sn-container max-w-3xl">
        <span
          className="sn-mono inline-block mb-4 px-2.5 py-1 rounded"
          style={{
            background: interview.tier === "live" ? "var(--sn-accent)" : "var(--sn-raised)",
            color: interview.tier === "live" ? "var(--sn-on-accent)" : "var(--sn-muted)",
            border: interview.tier === "live" ? "none" : "1px solid var(--sn-line-strong)",
          }}
        >
          {interview.tier === "live" ? "Founder Focus Live (paid feature)" : "Founder Focus"}
        </span>

        {interview.fictional && (
          <p
            className="sn-mono mb-4 inline-block ml-2 px-2.5 py-1 rounded"
            style={{ background: "var(--sn-signal)", color: "var(--sn-on-accent)" }}
          >
            Sample, fictional
          </p>
        )}

        <h1 className="sn-h font-bold text-3xl md:text-5xl leading-tight" style={{ color: "var(--sn-text)" }}>
          {interview.headline}
        </h1>

        <div className="flex items-center gap-4 mt-6">
          <div
            className="w-16 h-16 rounded-full shrink-0 flex items-center justify-center sn-mono text-[0.6rem] text-center"
            style={{ background: "var(--sn-raised)", border: "1px solid var(--sn-line-strong)", color: "var(--sn-muted)" }}
            aria-hidden="true"
          >
            PHOTO
          </div>
          <div>
            <p className="sn-h font-semibold text-lg" style={{ color: "var(--sn-text)" }}>{interview.founderName}</p>
            <p className="text-sm" style={{ color: "var(--sn-muted)" }}>{interview.role}, {interview.company} &middot; {interview.country}</p>
          </div>
        </div>

        <p className="mt-6 text-base leading-relaxed" style={{ color: "var(--sn-body)" }}>{interview.bio}</p>

        {interview.videoUrl && (
          <div className="mt-8 aspect-video rounded-[var(--sn-radius-md)] overflow-hidden" style={{ border: "1px solid var(--sn-line)" }}>
            <iframe
              src={interview.videoUrl}
              title={`${interview.founderName} video interview`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}

        <div className="mt-10 space-y-8">
          {interview.questions.map((qa, i) => (
            <div key={i}>
              <h2 className="sn-h font-semibold text-xl" style={{ color: "var(--sn-text)" }}>{qa.q}</h2>
              <p className="mt-2.5 leading-relaxed" style={{ color: "var(--sn-body)" }}>{qa.a}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mt-10" aria-label="Share this interview">
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="sn-btn sn-btn-outline"
          >
            Share on LinkedIn
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="sn-btn sn-btn-outline"
          >
            Share on X
          </a>
        </div>

        <div className="sn-card p-8 mt-14">
          <h2 className="sn-h font-semibold text-xl" style={{ color: "var(--sn-text)" }}>
            Turn this interview into your founder brand.
          </h2>
          <p className="mt-2.5 text-sm" style={{ color: "var(--sn-body)" }}>
            Founder Voice turns your voice into a steady publishing
            schedule on LinkedIn and X.
          </p>
          <Link href="/micro-packages#founder-voice" data-cursor-hover className="sn-btn sn-btn-solid mt-5">
            See Founder Voice
          </Link>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLdFor(interview)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLdFor(interview.founderName, `/founder-focus/${interview.slug}`)),
        }}
      />
    </div>
  );
}
