import type { Metadata } from "next";
import ApplyForm from "@/components/founder-focus/ApplyForm";
import { webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Apply | Founder Focus",
  description: "Apply for a free Founder Focus written interview, or the paid Founder Focus Live upgrade.",
  alternates: { canonical: "/founder-focus/apply" },
};

export default function FounderFocusApplyPage() {
  return (
    <div className="sn-page pt-28 md:pt-36 pb-24">
      <div className="sn-container max-w-2xl">
        <p className="sn-mono mb-3" style={{ color: "var(--sn-accent)" }}>Founder Focus</p>
        <h1 className="sn-h font-bold text-3xl md:text-5xl leading-tight" style={{ color: "var(--sn-text)" }}>
          Apply for Founder Focus
        </h1>
        <p className="mt-4 text-base" style={{ color: "var(--sn-body)" }}>
          Takes a few minutes. We review applications on a rolling,
          editorial basis and reply by email.
        </p>

        <div className="mt-10">
          <ApplyForm />
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "Apply | Founder Focus | Markoholics",
              description: metadata.description as string,
              path: "/founder-focus/apply",
            })
          ),
        }}
      />
    </div>
  );
}
