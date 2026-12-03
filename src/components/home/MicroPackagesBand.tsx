"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

export default function MicroPackagesBand() {
  return (
    <section className="sn-page py-16 md:py-20 border-t" style={{ borderColor: "var(--sn-line)" }}>
      <div className="sn-container">
        <div className="sn-card p-8 md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-xl">
            <p className="sn-mono mb-3" style={{ color: "var(--sn-accent)" }}>Smaller budgets welcome</p>
            <h2 className="sn-h font-bold text-3xl md:text-4xl" style={{ color: "var(--sn-text)" }}>
              Smaller budget, same system.
            </h2>
            <p className="mt-4 text-base" style={{ color: "var(--sn-body)" }}>
              Start with a micro package and move up when the numbers justify it.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/micro-packages"
              data-cursor-hover
              className="sn-btn sn-btn-solid"
              onClick={() => trackEvent("micro_packages_click", { from: "home" })}
            >
              See micro packages
            </Link>
            <Link href="/fit-check" data-cursor-hover className="sn-btn sn-btn-outline">
              Not sure? Take the Fit Check
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
