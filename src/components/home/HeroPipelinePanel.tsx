// Illustrative "live pipeline" panel for the hero, per brief section 5:
// "an animated live pipeline panel (bars growing, a cycling feed of
// signal, verified and reply rows, a stalled deal alert) labelled
// 'Illustrative data'." Pure CSS animation (sn-bar-grow, sn-feed-row,
// sn-scan, sn-pulse — all defined in globals.css and disabled under
// prefers-reduced-motion), so this needs no client JS and can't delay
// LCP or block interaction.

const BARS = [
  { label: "Contacted", height: 100 },
  { label: "Replied", height: 62 },
  { label: "Positive", height: 38 },
  { label: "Booked", height: 26 },
  { label: "Held", height: 20 },
  { label: "Closed", height: 9 },
];

const FEED = [
  { kind: "Signal", text: "Series A announced · [CLIENT]", delay: "0s" },
  { kind: "Verified", text: "Reviewed by a person · 3 contacts", delay: "3s" },
  { kind: "Reply", text: "Positive reply · call booked", delay: "6s" },
];

export default function HeroPipelinePanel() {
  return (
    <div
      className="relative overflow-hidden rounded-[var(--sn-radius-lg)] p-6"
      style={{ background: "var(--sn-raised)", border: "1px solid var(--sn-line)" }}
      role="img"
      aria-label="Illustrative live pipeline dashboard: six funnel stages, a cycling feed of signal, verified and reply events, and one stalled-deal alert. Fictional sample data."
    >
      <div className="sn-scan" aria-hidden="true" />
      <div className="flex items-center justify-between mb-5">
        <div className="sn-mono flex items-center gap-2" style={{ color: "var(--sn-body)" }}>
          <span className="sn-dot sn-pulse" style={{ background: "var(--sn-signal)" }} aria-hidden="true" />
          Live pipeline
        </div>
        <div className="sn-mono" style={{ color: "var(--sn-muted)" }}>Illustrative data</div>
      </div>

      <div className="flex items-end gap-2.5 h-[140px] border-b pb-0" style={{ borderColor: "var(--sn-line)" }} aria-hidden="true">
        {BARS.map((bar, i) => (
          <div key={bar.label} className="flex-1 flex flex-col justify-end h-full min-w-0">
            <div
              className="sn-bar-grow rounded-t"
              style={{
                height: `${bar.height}%`,
                background: i === BARS.length - 1 ? "var(--sn-signal)" : "var(--sn-accent)",
                opacity: 1 - i * 0.1,
                animationDelay: `${i * 0.18}s`,
              }}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-2.5 mt-2" aria-hidden="true">
        {BARS.map((bar) => (
          <div key={bar.label} className="sn-mono flex-1 min-w-0 overflow-hidden text-[0.6rem]" style={{ color: "var(--sn-muted)" }}>
            {bar.label}
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-2" aria-hidden="true">
        {FEED.map((f) => (
          <div key={f.kind} className="sn-feed-row flex gap-3 items-center" style={{ animationDelay: f.delay }}>
            <span className="sn-mono text-[0.65rem]" style={{ color: "var(--sn-signal)", minWidth: 76 }}>{f.kind}</span>
            <span className="text-sm" style={{ color: "var(--sn-text-high)" }}>{f.text}</span>
          </div>
        ))}
      </div>

      <div
        className="mt-4 flex items-center gap-3 rounded-[var(--sn-radius-sm)] px-3.5 py-2.5"
        style={{ border: "1px solid var(--sn-accent)" }}
      >
        <span className="sn-dot sn-pulse" style={{ background: "var(--sn-accent)" }} aria-hidden="true" />
        <span className="text-sm" style={{ color: "var(--sn-text-high)" }}>
          1 deal stalled for 7 days. Follow-up drafted for approval.
        </span>
      </div>
    </div>
  );
}
