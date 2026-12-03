import Reveal from "@/components/Reveal";
import TextReveal from "@/components/TextReveal";

// Brief section 5: "Diagnosis: 'Most agencies sell activity. Founders need
// qualified conversations.' Three short cards." Card copy matches the
// client-supplied Home mockup verbatim.
const problems = [
  {
    label: "01",
    title: "Volume without verification",
    body: "AI will send ten thousand messages. A person checks the accounts, the signals behind them and every line before it goes out.",
  },
  {
    label: "02",
    title: "Calls that never close",
    body: "We track show up rate, buyer intent and call notes, so weak qualification shows up in week two, not month three.",
  },
  {
    label: "03",
    title: "Reports that arrive monthly",
    body: "You see every campaign and every stalled deal live, in one place, without chasing anyone.",
  },
];

export default function ProblemSection() {
  return (
    <section className="sn-page py-16 md:py-24 border-t" style={{ borderColor: "var(--sn-line)" }}>
      <div className="sn-container">
        <p className="sn-mono mb-3" style={{ color: "var(--sn-accent)" }}>Diagnosis</p>
        <h2 className="sn-h font-bold text-3xl md:text-[2.75rem] leading-tight max-w-3xl" style={{ color: "var(--sn-text)" }}>
          <TextReveal text="Most agencies sell activity. Founders need qualified conversations." triggerOnView as="span" className="block" />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="sn-card p-7 md:p-8 h-full">
                <p className="sn-mono" style={{ color: "var(--sn-muted)" }}>{p.label}</p>
                <h3 className="sn-h font-semibold text-xl mt-3.5" style={{ color: "var(--sn-text)" }}>
                  {p.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--sn-body)" }}>{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
