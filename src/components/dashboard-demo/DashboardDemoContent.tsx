"use client";

import { useState } from "react";
import {
  funnelStages,
  dashboardKpis,
  stalledDeals,
  approvalQueue,
  callQualityRows,
} from "@data/demo-dashboard";
import { trackEvent } from "@/lib/analytics";

type Tab = "pipeline" | "approval" | "calls";

const TABS: { id: Tab; label: string }[] = [
  { id: "pipeline", label: "Pipeline" },
  { id: "approval", label: "Approval queue" },
  { id: "calls", label: "Call quality" },
];

function IllustrativeLabel() {
  return (
    <p className="sn-mono inline-flex items-center gap-2 mb-6" style={{ color: "var(--sn-muted)" }}>
      <span className="sn-dot sn-pulse" style={{ background: "var(--sn-signal)" }} aria-hidden="true" />
      Illustrative data &middot; Client: Lattice Forge (fictional sample)
    </p>
  );
}

function PipelineTab() {
  return (
    <div>
      <IllustrativeLabel />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {dashboardKpis.map((k) => (
          <div key={k.label} className="sn-card p-5">
            <p className="sn-mono text-[0.6rem]" style={{ color: "var(--sn-muted)" }}>{k.label}</p>
            <p className="sn-h font-bold text-3xl mt-2" style={{ color: "var(--sn-text)" }}>{k.value}</p>
            <p className="text-xs mt-1.5" style={{ color: "var(--sn-body)" }}>{k.detail}</p>
          </div>
        ))}
      </div>

      <div
        className="flex items-end gap-2 h-[180px] overflow-x-auto pb-1"
        role="img"
        aria-label={`Eight stage funnel: ${funnelStages.map((s) => `${s.label} ${s.count}`).join(", ")}`}
      >
        {funnelStages.map((stage, i) => (
          <div key={stage.label} className="flex-1 min-w-[64px] flex flex-col items-center justify-end h-full" aria-hidden="true">
            <span className="text-xs mb-1.5" style={{ color: "var(--sn-text-high)" }}>{stage.count}</span>
            <div
              className="sn-bar-grow w-full rounded-t"
              style={{
                height: `${Math.max(stage.percentOfTop, 4)}%`,
                background: i > 4 ? "var(--sn-signal)" : "var(--sn-accent)",
                animationDelay: `${i * 0.12}s`,
              }}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-2">
        {funnelStages.map((stage) => (
          <span key={stage.label} className="sn-mono flex-1 min-w-[64px] text-center text-[0.55rem]" style={{ color: "var(--sn-muted)" }}>
            {stage.label}
          </span>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="sn-h font-semibold text-lg mb-4" style={{ color: "var(--sn-text)" }}>Stalled deals</h2>
        <div className="space-y-3">
          {stalledDeals.map((d) => (
            <div key={d.company} className="sn-card p-5 flex flex-wrap items-center gap-3" style={{ borderColor: "var(--sn-accent)" }}>
              <span className="sn-dot sn-pulse" style={{ background: "var(--sn-accent)" }} aria-hidden="true" />
              <p style={{ color: "var(--sn-text-high)" }}>
                <strong>{d.company}</strong> stalled for {d.age}. {d.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ApprovalTab() {
  const [approved, setApproved] = useState<Record<string, boolean>>({});
  return (
    <div>
      <IllustrativeLabel />
      <p className="text-sm mb-6" style={{ color: "var(--sn-body)" }}>
        Client state only -- approving here does not send a real message.
      </p>
      <div className="space-y-4">
        {approvalQueue.map((draft) => {
          const isApproved = !!approved[draft.id];
          return (
            <div key={draft.id} className="sn-card p-6">
              <p className="sn-mono mb-2" style={{ color: "var(--sn-muted)" }}>To: {draft.to}</p>
              <p style={{ color: "var(--sn-text-high)" }}>{draft.message}</p>
              <button
                type="button"
                onClick={() => setApproved((prev) => ({ ...prev, [draft.id]: true }))}
                disabled={isApproved}
                className="sn-btn mt-4"
                style={
                  isApproved
                    ? { background: "var(--sn-raised-2)", color: "var(--sn-signal)", border: "1px solid var(--sn-line-strong)" }
                    : { background: "var(--sn-accent)", color: "var(--sn-on-accent)" }
                }
              >
                {isApproved ? "Approved" : "Approve and send"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CallsTab() {
  return (
    <div>
      <IllustrativeLabel />
      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[560px]">
          <caption className="sr-only">Call quality for recent meetings</caption>
          <thead>
            <tr>
              <th scope="col" className="text-left sn-mono pb-3 pr-4" style={{ color: "var(--sn-muted)" }}>Company</th>
              <th scope="col" className="text-left sn-mono pb-3 px-4" style={{ color: "var(--sn-muted)" }}>Show up</th>
              <th scope="col" className="text-left sn-mono pb-3 px-4" style={{ color: "var(--sn-muted)" }}>Buyer intent</th>
              <th scope="col" className="text-left sn-mono pb-3 pl-4" style={{ color: "var(--sn-muted)" }}>Transcript note</th>
            </tr>
          </thead>
          <tbody>
            {callQualityRows.map((row) => (
              <tr key={row.company} className="border-t" style={{ borderColor: "var(--sn-line)" }}>
                <th scope="row" className="text-left py-3 pr-4 font-medium" style={{ color: "var(--sn-text)" }}>{row.company}</th>
                <td className="py-3 px-4" style={{ color: row.showedUp === "Yes" ? "var(--sn-signal)" : "var(--sn-muted)" }}>{row.showedUp}</td>
                <td className="py-3 px-4" style={{ color: "var(--sn-text-high)" }}>{row.buyerIntent}</td>
                <td className="py-3 pl-4 text-sm" style={{ color: "var(--sn-body)" }}>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function DashboardDemoContent() {
  const [tab, setTab] = useState<Tab>("pipeline");

  const selectTab = (t: Tab) => {
    setTab(t);
    trackEvent("dashboard_demo_tab", { tab: t });
  };

  return (
    <div className="sn-page pt-28 md:pt-36 pb-24">
      <div className="sn-container">
        <p className="sn-mono mb-3" style={{ color: "var(--sn-accent)" }}>Demo workspace</p>
        <h1 className="sn-h font-bold text-3xl md:text-5xl leading-tight max-w-2xl" style={{ color: "var(--sn-text)" }}>
          What your dashboard shows, every morning.
        </h1>

        <div role="tablist" aria-label="Dashboard views" className="flex flex-wrap gap-2 mt-10">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => selectTab(t.id)}
              className="rounded-[var(--sn-radius-sm)] font-semibold text-sm px-4 py-2.5 min-h-[44px]"
              style={
                tab === t.id
                  ? { background: "var(--sn-accent)", color: "var(--sn-on-accent)" }
                  : { background: "transparent", color: "var(--sn-body)", border: "1px solid var(--sn-line-strong)" }
              }
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-10" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
          {tab === "pipeline" && <PipelineTab />}
          {tab === "approval" && <ApprovalTab />}
          {tab === "calls" && <CallsTab />}
        </div>
      </div>
    </div>
  );
}
