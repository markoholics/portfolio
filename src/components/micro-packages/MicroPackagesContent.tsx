"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  microPackages,
  microPackageComparison,
  formatPrice,
  type Price,
} from "@config/pricing";
import { IS_PREVIEW } from "@/lib/preview";
import { trackEvent } from "@/lib/analytics";

type Market = "IN" | "US";
const STORAGE_KEY = "markoholics-micro-packages-market";

function DraftPriceMarker() {
  if (!IS_PREVIEW) return null;
  return (
    <span
      className="sn-mono ml-2 px-1.5 py-0.5 rounded text-[0.55rem] align-middle"
      style={{ background: "var(--sn-signal)", color: "var(--sn-on-accent)" }}
      title="Hypothesis price, not yet tested with real customers"
    >
      Draft price
    </span>
  );
}

function PriceLine({ price, market }: { price: Price; market: Market }) {
  const currency = market === "IN" ? "INR" : "USD";
  const amountKnown = currency === "INR" ? price.inr !== null : price.usd !== null;
  const display = price.inr === null && price.usd === null ? "[PRICE]" : formatPrice(price, currency);
  return (
    <span className="sn-h font-bold text-2xl" style={{ color: "var(--sn-text)" }}>
      {amountKnown && price.status === "hypothesis" ? "from " : ""}
      {display}
      {price.status === "hypothesis" && <DraftPriceMarker />}
    </span>
  );
}

export default function MicroPackagesContent() {
  const [market, setMarket] = useState<Market>("IN");

  useEffect(() => {
    // Reads a value persisted by a previous visit once, after mount, to
    // avoid an SSR/client hydration mismatch (the server has no
    // localStorage, so the first render always has to assume "IN").
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot read of persisted client state on mount, not a synchronization loop
      if (saved === "IN" || saved === "US") setMarket(saved);
    } catch {
      // localStorage can throw (private mode, blocked storage) -- default stands.
    }
  }, []);

  const setAndStore = (m: Market) => {
    setMarket(m);
    try {
      window.localStorage.setItem(STORAGE_KEY, m);
    } catch {
      // Best-effort only; the toggle still works for this page view.
    }
    trackEvent("market_toggle", { market: m });
  };

  return (
    <div className="sn-page pt-28 md:pt-36 pb-24">
      <div className="sn-container">
        <p className="sn-mono mb-3" style={{ color: "var(--sn-accent)" }}>Micro packages</p>
        <h1 className="sn-h font-bold text-4xl md:text-6xl leading-tight max-w-3xl" style={{ color: "var(--sn-text)" }}>
          Smaller budget, same system.
        </h1>
        <p className="mt-5 text-lg max-w-xl" style={{ color: "var(--sn-body)" }}>
          Start with a micro package and move up when the numbers justify
          it. These are the only prices on the site shown in a smaller
          monthly range than a full engagement.
        </p>

        <div
          role="group"
          aria-label="Choose market"
          className="inline-flex mt-8 p-1 rounded-[10px]"
          style={{ border: "1px solid var(--sn-line-strong)" }}
        >
          {(["IN", "US"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={market === m}
              onClick={() => setAndStore(m)}
              className="rounded-[7px] font-semibold text-sm px-4 py-2.5 min-h-[44px] transition-colors"
              style={
                market === m
                  ? { background: "var(--sn-accent)", color: "var(--sn-on-accent)" }
                  : { background: "transparent", color: "var(--sn-body)" }
              }
            >
              {m === "IN" ? "India · INR" : "US · USD"}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
          {microPackages.map((pkg) => (
            <div key={pkg.id} id={pkg.id === "founder-voice" ? "founder-voice" : undefined} className="sn-card p-7 md:p-8 flex flex-col scroll-mt-28">
              <h2 className="sn-h font-semibold text-2xl" style={{ color: "var(--sn-text)" }}>{pkg.name}</h2>
              <p className="sn-mono mt-2" style={{ color: "var(--sn-signal)" }}>{pkg.tag}</p>
              <p className="mt-3 text-sm leading-relaxed flex-1" style={{ color: "var(--sn-body)" }}>
                {pkg.description}
              </p>

              <ul className="mt-5 space-y-2 text-sm" style={{ color: "var(--sn-text-high)" }}>
                {pkg.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="sn-dot mt-1.5" style={{ background: "var(--sn-accent)" }} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t" style={{ borderColor: "var(--sn-line)" }}>
                {pkg.prices.map((p) => (
                  <div key={p.label} className="flex items-baseline justify-between flex-wrap gap-1 mb-1.5">
                    {pkg.prices.length > 1 && (
                      <span className="text-xs" style={{ color: "var(--sn-muted)" }}>{p.label}</span>
                    )}
                    <PriceLine price={p.price} market={market} />
                    {p.price.unit && (
                      <span className="text-xs" style={{ color: "var(--sn-muted)" }}>{p.price.unit}</span>
                    )}
                  </div>
                ))}
                <p className="text-xs mt-2" style={{ color: "var(--sn-muted)" }}>{pkg.term}</p>
              </div>

              <p className="text-xs mt-4 italic" style={{ color: "var(--sn-muted-2)" }}>
                Where the humans sit: {pkg.humanNote}
              </p>

              <Link
                href="/contact"
                data-cursor-hover
                className="sn-btn sn-btn-solid mt-6 justify-center"
                onClick={() => trackEvent("micro_packages_click", { from: "micro_packages_card", package: pkg.id })}
              >
                {pkg.ctaLabel}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 overflow-x-auto">
          <table className="w-full border-collapse min-w-[560px]">
            <caption className="sr-only">Comparison of the three micro packages</caption>
            <thead>
              <tr>
                <th scope="col" className="text-left sn-mono pb-3 pr-4" style={{ color: "var(--sn-muted)" }}></th>
                {microPackages.map((pkg) => (
                  <th key={pkg.id} scope="col" className="text-left sn-mono pb-3 px-4" style={{ color: "var(--sn-text)" }}>
                    {pkg.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {microPackageComparison.map((row) => (
                <tr key={row.row} className="border-t" style={{ borderColor: "var(--sn-line)" }}>
                  <th scope="row" className="text-left py-3 pr-4 text-sm font-medium" style={{ color: "var(--sn-body)" }}>
                    {row.row}
                  </th>
                  {row.cells.map((cell, i) => (
                    <td key={i} className="py-3 px-4 text-sm" style={{ color: "var(--sn-text-high)" }}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="sn-card p-8 md:p-10 mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-lg max-w-xl" style={{ color: "var(--sn-text)" }}>
            Not sure which route suits you, or need the full Sprint, Engine
            or Partner engagement instead of a micro package?
          </p>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/fit-check" data-cursor-hover className="sn-btn sn-btn-outline">
              Take the Fit Check
            </Link>
            <Link href="/services" data-cursor-hover className="sn-btn sn-btn-outline">
              See full engagements
            </Link>
            <Link href="/contact" data-cursor-hover className="sn-btn sn-btn-solid">
              Book a call
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
