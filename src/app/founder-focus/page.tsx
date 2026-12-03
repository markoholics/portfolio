import type { Metadata } from "next";
import Link from "next/link";
import { founderFocusInterviews, FOUNDER_FOCUS_MONTHLY_CAP } from "@/content/founder-focus";
import { founderFocusLive, formatPrice } from "@config/pricing";
import FAQAccordion from "@/components/FAQAccordion";
import LiveTierCtas from "@/components/founder-focus/LiveTierCtas";
import { webPageJsonLd } from "@/lib/seo";

const REACH = process.env.NEXT_PUBLIC_FOUNDER_FOCUS_REACH || "[LIST SIZE]";
const BOOKING_URL = process.env.FOUNDER_FOCUS_BOOKING_URL || "";

export const metadata: Metadata = {
  title: "Founder Focus",
  description:
    "A free written interview for founders and leaders of tech and AI companies in India and abroad, with a paid video upgrade. No guarantees of press pickup, traffic or sales.",
  alternates: { canonical: "/founder-focus" },
};

const STEPS = [
  { n: "01", t: "Apply", d: "Tell us about you and your company, and which tier you are interested in." },
  { n: "02", t: "Answer", d: "Eight to ten written questions. Edited by us, approved by you before anything is published." },
  { n: "03", t: "Get featured", d: "Published on this website, on your own schedule within our editorial calendar." },
];

const founderFocusFaq = [
  {
    q: "Is this independent journalism?",
    a: "No. Founder Focus is a Markoholics editorial feature. The paid Live tier is clearly disclosed as paid, on the page and in any email, and is never presented as independent journalism.",
  },
  {
    q: "Can I edit my interview before it is published?",
    a: "Yes. You approve the written interview before it goes live, and you can ask for it to be removed afterwards.",
  },
  {
    q: "How is Founder Focus selected?",
    a: `Selection is editorial. We feature a capped number of interviews each month (${FOUNDER_FOCUS_MONTHLY_CAP}) and set the publication date.`,
  },
  {
    q: "Do you guarantee press pickup, traffic or leads?",
    a: "No. We do not guarantee press pickup, traffic, leads or sales from a Founder Focus interview, free or paid.",
  },
];

export default function FounderFocusPage() {
  return (
    <div className="sn-page pt-28 md:pt-36 pb-24">
      <div className="sn-container">
        <p className="sn-mono mb-3" style={{ color: "var(--sn-accent)" }}>Founder Focus</p>
        <h1 className="sn-h font-bold text-4xl md:text-6xl leading-tight max-w-3xl" style={{ color: "var(--sn-text)" }}>
          Founder brand needs press. Start with a free interview.
        </h1>
        <p className="mt-5 text-lg max-w-xl" style={{ color: "var(--sn-body)" }}>
          A free published interview for founders and leaders of tech and
          AI companies in India and abroad, with an optional paid upgrade.
        </p>
        <Link href="/founder-focus/apply" data-cursor-hover className="sn-btn sn-btn-solid mt-7 inline-flex">
          Apply for Founder Focus
        </Link>

        {/* How it works */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16">
          {STEPS.map((s) => (
            <div key={s.n} className="sn-card p-7">
              <p className="sn-mono" style={{ color: "var(--sn-muted)" }}>{s.n}</p>
              <h2 className="sn-h font-semibold text-xl mt-3" style={{ color: "var(--sn-text)" }}>{s.t}</h2>
              <p className="mt-2.5 text-sm" style={{ color: "var(--sn-body)" }}>{s.d}</p>
            </div>
          ))}
        </div>

        {/* Tiers */}
        <h2 className="sn-h font-bold text-2xl md:text-3xl mt-20 mb-6" style={{ color: "var(--sn-text)" }}>Two tiers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="sn-card p-8">
            <p className="sn-mono" style={{ color: "var(--sn-signal)" }}>Founder Focus</p>
            <h3 className="sn-h font-semibold text-2xl mt-2" style={{ color: "var(--sn-text)" }}>Free written interview</h3>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--sn-body)" }}>
              Eight to ten questions answered in writing, edited by us,
              approved by you, then published on this website. Selection is
              editorial, capped at {FOUNDER_FOCUS_MONTHLY_CAP}. We set the
              publication date.
            </p>
            <Link href="/founder-focus/apply" data-cursor-hover className="sn-btn sn-btn-outline mt-6">
              Apply free
            </Link>
          </div>
          <div className="sn-card p-8" style={{ borderColor: "var(--sn-accent)" }}>
            <p className="sn-mono" style={{ color: "var(--sn-signal)" }}>Founder Focus Live</p>
            <h3 className="sn-h font-semibold text-2xl mt-2" style={{ color: "var(--sn-text)" }}>
              {formatPrice(founderFocusLive, "USD")}, one time
              <span className="text-base font-normal" style={{ color: "var(--sn-muted)" }}>
                {" "}(INR [INR TBC])
              </span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--sn-body)" }}>
              Everyone starts with the free written interview. This tier adds
              a second interview: a 60 minute virtual video interview,
              recorded, published on the site with the video and a
              transcript, featured in the Previously in GTM newsletter, and
              sent by email to our list of tech leaders and founders in
              India and abroad ({REACH} opted-in contacts).
            </p>
            <p className="mt-3 text-xs" style={{ color: "var(--sn-muted)" }}>
              Disclosed as a paid feature on the page and in the email, never presented as independent journalism.
            </p>
            <LiveTierCtas bookingUrl={BOOKING_URL} />
          </div>
        </div>

        {/* Who we feature */}
        <h2 className="sn-h font-bold text-2xl md:text-3xl mt-20 mb-4" style={{ color: "var(--sn-text)" }}>Who we feature</h2>
        <p className="max-w-2xl text-base" style={{ color: "var(--sn-body)" }}>
          Founders and leaders of tech and AI companies in India and
          abroad. Every featured founder is also a warm introduction to
          Founder Voice, our ghostwriting package, on{" "}
          <Link href="/micro-packages" className="sn-link">Micro Packages</Link>.
        </p>

        {/* Published interviews */}
        <h2 className="sn-h font-bold text-2xl md:text-3xl mt-20 mb-6" style={{ color: "var(--sn-text)" }}>Interviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {founderFocusInterviews.map((i) => (
            <Link key={i.slug} href={`/founder-focus/${i.slug}`} data-cursor-hover className="sn-card p-6 block">
              {i.fictional && (
                <span
                  className="sn-mono inline-block mb-3 px-2 py-1 rounded text-[0.6rem]"
                  style={{ background: "var(--sn-signal)", color: "var(--sn-on-accent)" }}
                >
                  Sample, fictional
                </span>
              )}
              <h3 className="sn-h font-semibold text-lg" style={{ color: "var(--sn-text)" }}>{i.founderName}</h3>
              <p className="text-sm mt-1" style={{ color: "var(--sn-muted)" }}>{i.role}, {i.company}</p>
              <p className="text-sm mt-3" style={{ color: "var(--sn-body)" }}>{i.headline}</p>
            </Link>
          ))}
        </div>

        <FAQAccordion items={founderFocusFaq} eyebrow="Questions" heading="Before you apply." />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "Founder Focus | Markoholics",
              description: metadata.description as string,
              path: "/founder-focus",
            })
          ),
        }}
      />
    </div>
  );
}
