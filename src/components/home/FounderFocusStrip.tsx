import Link from "next/link";

export default function FounderFocusStrip() {
  return (
    <section className="sn-page py-14 md:py-16 border-t" style={{ borderColor: "var(--sn-line)" }}>
      <div className="sn-container">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 sn-card p-7 md:p-9">
          <p className="sn-h text-xl md:text-2xl font-semibold max-w-2xl" style={{ color: "var(--sn-text)" }}>
            Founder brand needs press. Start with a free interview.
          </p>
          <Link href="/founder-focus" data-cursor-hover className="sn-btn sn-btn-outline shrink-0">
            Visit Founder Focus
          </Link>
        </div>
      </div>
    </section>
  );
}
