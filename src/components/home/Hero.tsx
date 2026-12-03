"use client";

import Link from "next/link";
import { PRICING } from "@/lib/fit-check/config";
import HeroPipelinePanel from "@/components/home/HeroPipelinePanel";
import { trackEvent } from "@/lib/analytics";

export default function Hero() {
  return (
    <section className="relative sn-page pt-28 md:pt-36 pb-16 md:pb-20 overflow-hidden">
      <div className="sn-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <p className="sn-mono mb-6" style={{ color: "var(--sn-accent)" }}>
              AI-native GTM engine &middot; Human approved
            </p>

            <h1
              className="sn-h font-bold tracking-tight text-[2.75rem] sm:text-5xl lg:text-[4.5rem] leading-[1.02]"
              style={{ color: "var(--sn-text)" }}
            >
              Pipeline you can watch being built.
            </h1>

            {/* Brief section 5: keep this exact line visible as the secondary
                heading, unchanged, so search ranking for it is protected. */}
            <h2
              className="sn-h font-semibold mt-5 text-xl sm:text-2xl"
              style={{ color: "var(--sn-body)" }}
            >
              Building AI-Native GTM Engines for Tech Founders.
            </h2>

            <p
              className="mt-6 text-lg leading-relaxed max-w-xl"
              style={{ color: "var(--sn-body)" }}
            >
              Markoholics runs signal-led outbound and founder brand for
              funded tech teams in India and the US. A person approves every
              message. Every deal sits on a live dashboard you can open any
              morning.
            </p>

            <p className="mt-4 text-base font-medium" style={{ color: "var(--sn-text)" }}>
              Starting at{" "}
              <span style={{ color: "var(--sn-accent)" }}>
                &#8377;{PRICING.sprint.amount.toLocaleString("en-IN")}/month.
              </span>{" "}
              All engagements are outcome-based, not time-based.
            </p>

            <div className="flex flex-wrap gap-3 mt-9">
              <Link
                href="/gtm-index"
                data-cursor-hover
                className="sn-btn sn-btn-solid"
                onClick={() => trackEvent("cta_audit_click", { from: "home_hero" })}
              >
                Run my free GTM Index
              </Link>
              <Link href="/fit-check#pricing" data-cursor-hover className="sn-btn sn-btn-outline">
                See What It Costs
              </Link>
              <Link href="/work" data-cursor-hover className="sn-btn sn-btn-outline">
                See the Engine in Action
              </Link>
            </div>

            <Link
              href="/dashboard-demo"
              data-cursor-hover
              className="sn-link inline-block mt-6 text-sm font-medium"
            >
              See the live dashboard &rarr;
            </Link>
          </div>

          <HeroPipelinePanel />
        </div>
      </div>
    </section>
  );
}
