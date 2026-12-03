import Link from "next/link";

export default function FitFilter() {
  return (
    <section id="fit" className="sn-page py-16 md:py-24 border-t" style={{ borderColor: "var(--sn-line)" }}>
      <div className="sn-container">
        <p className="sn-mono mb-3" style={{ color: "var(--sn-accent)" }}>Fit check</p>
        <h2 className="sn-h font-bold text-3xl md:text-[2.75rem] leading-tight max-w-3xl" style={{ color: "var(--sn-text)" }}>
          We say no early. It saves you a month.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
          <Link
            href="/fit-check"
            data-cursor-hover
            className="sn-card p-7 md:p-9 block"
            style={{ borderColor: "var(--sn-accent)" }}
          >
            <p className="sn-mono mb-4" style={{ color: "var(--sn-accent)" }}>Worth a call</p>
            <ul className="space-y-2.5 text-base" style={{ color: "var(--sn-text-high)" }}>
              <li>B2B tech or AI team in India or the US with a live product</li>
              <li>A buyer you can describe in one sentence</li>
              <li>A founder or sales lead who can take the calls we book</li>
            </ul>
          </Link>

          <Link href="/fit-check" data-cursor-hover className="sn-card p-7 md:p-9 block">
            <p className="sn-mono mb-4" style={{ color: "var(--sn-muted-2)" }}>Probably not us</p>
            <ul className="space-y-2.5 text-base" style={{ color: "var(--sn-body)" }}>
              <li>B2C, ecommerce or consumer apps</li>
              <li>Teams expecting a guaranteed close &mdash; we build pipeline, you close it</li>
              <li>Budgets that need results in two weeks</li>
            </ul>
          </Link>
        </div>
      </div>
    </section>
  );
}
