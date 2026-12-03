"use client";

import { useState } from "react";
import Link from "next/link";
import { PRICING_PLANS, PRICING, formatPlanAmount, type Currency } from "@/lib/fit-check/config";
import Reveal from "@/components/Reveal";
import TextReveal from "@/components/TextReveal";
import MagneticButton from "@/components/MagneticButton";
import CurrencyToggle from "@/components/pricing/CurrencyToggle";

const TIER_INDEX = ["01", "02", "03"];

export default function ServicesSection() {
  const [currency, setCurrency] = useState<Currency>("INR");

  return (
    <section className="sn-page py-16 md:py-24 border-t" style={{ borderColor: "var(--sn-line)" }}>
      <div className="sn-container">
        <div className="grid-12 mb-16">
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <p className="sn-mono mb-3" style={{ color: "var(--sn-accent)" }}>Offers</p>
              <h2 className="sn-h font-bold text-3xl md:text-[2.75rem] leading-tight" style={{ color: "var(--sn-text)" }}>
                <TextReveal text="Three ways to" triggerOnView as="span" className="block" />
                <TextReveal text="work with us." triggerOnView as="span" className="block" delay={0.1} />
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8 flex items-end">
            <Reveal delay={0.15}>
              <p className="text-lg" style={{ color: "var(--sn-body)" }}>
                Starting at {formatPlanAmount(PRICING.sprint.amount, "INR")} (+GST) for
                a six month Sprint. All engagements are outcome-based,
                not time-based. We don&apos;t sell hours, we build systems
                that generate returns.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="flex justify-end mb-6">
          <CurrencyToggle currency={currency} onChange={setCurrency} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-grey/10">
          {PRICING_PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1}>
              <div
                className={`relative flex flex-col h-full p-8 md:p-10 ${
                  plan.highlight ? "bg-white" : "bg-black"
                }`}
              >
                {plan.highlight && (
                  <span
                    className="absolute top-0 right-8 text-[0.6rem] uppercase tracking-[0.22em] px-3 py-1.5 font-medium"
                    style={{ background: "var(--sn-accent)", color: "var(--sn-on-accent)" }}
                  >
                    Most Popular
                  </span>
                )}

                <div className="mb-8">
                  <span
                    className={`font-display text-5xl block mb-6 ${
                      plan.highlight ? "text-black/30" : "text-grey/30"
                    }`}
                  >
                    {TIER_INDEX[i]}
                  </span>
                  <h3
                    className={`font-display text-2xl md:text-3xl mb-2 ${
                      plan.highlight ? "text-black" : "text-white"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-4 flex-wrap">
                    <span
                      className={`font-display text-4xl md:text-5xl ${
                        plan.highlight ? "text-black" : "text-white"
                      }`}
                    >
                      {formatPlanAmount(
                        currency === "INR" ? plan.amount : plan.usdAmount,
                        currency
                      )}
                    </span>
                    {currency === "INR" && (
                      <span
                        className={`text-sm ${
                          plan.highlight ? "text-black/60" : "text-grey"
                        }`}
                      >
                        + GST
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      plan.highlight ? "text-black/70" : "text-grey"
                    }`}
                  >
                    {plan.period}
                  </p>
                </div>

                <ul className="space-y-3 mb-10 flex-1">
                  {plan.features.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-3 text-sm ${
                        plan.highlight ? "text-black/80" : "text-mist"
                      }`}
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{
                          background: plan.highlight
                            ? "#000"
                            : "var(--sn-accent)",
                        }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <p
                  className={`text-xs leading-relaxed ${
                    plan.highlight ? "text-black/60" : "text-grey/70"
                  }`}
                >
                  {plan.commitment}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <p className="text-grey/50 text-xs text-center mt-8">
            Not sure which tier fits? Take the Fit Check and find out in about ninety seconds.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <MagneticButton href="/fit-check" variant="solid">
              Take the Fit Check
            </MagneticButton>
            <Link href="/services" data-cursor-hover className="sn-btn sn-btn-outline">
              See full service details
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
