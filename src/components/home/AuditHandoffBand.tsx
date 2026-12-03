"use client";

import { trackEvent } from "@/lib/analytics";

export default function AuditHandoffBand() {
  return (
    <section className="sn-container mt-10 md:mt-16">
      <div
        className="rounded-[var(--sn-radius-band)] p-8 md:p-14 flex flex-wrap gap-8 items-center justify-between"
        style={{ background: "var(--sn-accent)", color: "var(--sn-on-accent)" }}
      >
        <div className="flex-1 min-w-[280px]">
          <h2 className="sn-h font-bold text-3xl md:text-[2.75rem] leading-tight">
            See your GTM gaps in two minutes.
          </h2>
          <p className="mt-3 text-lg">
            Paste your website and socials. Get a summary report now and the
            full report by email.
          </p>
        </div>

        {/* Plain GET form: works with no JS, hands off to /gtm-index, where
            the full tool (untouched) does the actual analysis. */}
        <form
          action="/gtm-index"
          method="GET"
          className="flex-1 min-w-[280px] flex flex-wrap gap-3"
          onSubmit={() => trackEvent("cta_audit_click", { from: "home_audit_band" })}
        >
          <label htmlFor="audit-url" className="sn-mono w-full text-[0.65rem]">
            Your website
          </label>
          <input
            id="audit-url"
            name="url"
            type="text"
            placeholder="yourcompany.com"
            className="flex-1 min-w-[180px] rounded-[var(--sn-radius-sm)] px-4 text-base"
            style={{ border: "2px solid var(--sn-on-accent)", background: "var(--sn-text)", minHeight: 44 }}
          />
          <button
            type="submit"
            className="sn-btn font-semibold px-6"
            style={{ background: "var(--sn-on-accent)", color: "var(--sn-text)" }}
          >
            Run the audit
          </button>
        </form>
      </div>
    </section>
  );
}
