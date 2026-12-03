// Infinite signal ticker marquee (brief section 4/5). CSS animation
// (sn-tick, defined in globals.css), disabled under prefers-reduced-motion.
// The chip list is duplicated once so the 45s linear loop has no visible
// seam at the wrap point.

const CHIPS = [
  "Funding round",
  "VP Sales hired",
  "Hiring RevOps",
  "GitHub activity spike",
  "Reddit thread asking for a tool",
  "Product Hunt launch",
  "Leadership change",
  "New market page live",
];

export default function SignalTicker() {
  const chips = [...CHIPS, ...CHIPS];
  return (
    <div
      className="overflow-hidden py-4 border-y"
      style={{ borderColor: "var(--sn-line)", background: "var(--sn-ground)" }}
      aria-hidden="true"
    >
      <div className="sn-tick">
        {chips.map((chip, i) => (
          <div
            key={`${chip}-${i}`}
            className="sn-mono whitespace-nowrap rounded-full px-4 py-2"
            style={{ border: "1px solid var(--sn-line-strong)", color: "var(--sn-body)" }}
          >
            {chip}
          </div>
        ))}
      </div>
    </div>
  );
}
