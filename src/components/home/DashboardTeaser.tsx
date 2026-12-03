import Link from "next/link";

const KPIS = [
  { label: "Meetings held", value: "17", bar: 68, color: "var(--sn-accent)" },
  { label: "Show up rate", value: "77%", bar: 77, color: "var(--sn-accent)" },
  { label: "Qualified", value: "9", bar: 41, color: "var(--sn-signal)" },
  { label: "Stalled deals", value: "1", bar: 12, color: "var(--sn-signal)" },
];

export default function DashboardTeaser() {
  return (
    <section className="sn-page py-16 md:py-24 border-t" style={{ borderColor: "var(--sn-line)" }}>
      <div className="sn-container grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="sn-mono mb-3" style={{ color: "var(--sn-accent)" }}>The proof layer</p>
          <h2 className="sn-h font-bold text-3xl md:text-[2.75rem] leading-tight" style={{ color: "var(--sn-text)" }}>
            A booked call is not pipeline.
          </h2>
          <p className="mt-5 text-lg leading-relaxed" style={{ color: "var(--sn-body)" }}>
            Your dashboard tracks the whole path from first touch to closed
            deal, plus the things that explain why calls do not close: show
            up rate, buyer intent and call notes. Stalled deals flag
            themselves.
          </p>
          <Link href="/dashboard-demo" data-cursor-hover className="sn-btn sn-btn-solid mt-7 inline-flex">
            Open the demo dashboard
          </Link>
        </div>

        <div className="flex flex-wrap gap-4" role="img" aria-label="Four illustrative KPI tiles: meetings held 17, show up rate 77%, qualified 9, stalled deals 1.">
          {KPIS.map((k) => (
            <div key={k.label} className="sn-card flex-1 min-w-[150px] p-5">
              <p className="sn-mono text-[0.65rem]" style={{ color: "var(--sn-muted)" }}>{k.label}</p>
              <p className="sn-h font-bold text-4xl mt-2.5" style={{ color: "var(--sn-text)" }}>{k.value}</p>
              <div className="h-1 rounded mt-3.5 overflow-hidden" style={{ background: "var(--sn-line)" }}>
                <div className="sn-bar-grow-x h-full rounded" style={{ width: `${k.bar}%`, background: k.color }} />
              </div>
            </div>
          ))}
          <p className="sn-mono w-full text-[0.65rem]" style={{ color: "var(--sn-muted)" }}>
            Illustrative demo data
          </p>
        </div>
      </div>
    </section>
  );
}
