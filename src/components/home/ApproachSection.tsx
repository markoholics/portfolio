import { approachSteps } from "@/lib/data";
import Reveal from "@/components/Reveal";
import TextReveal from "@/components/TextReveal";

// Brief section 5: "the existing four phase framework ... with 'Human
// checkpoint' tags where a person reviews." Diagnose (the audit a
// strategist signs off) and Compound (the kill/reinvest call) are the two
// steps with a human decision in the existing copy; Architect and Execute
// are the AI-assisted build/run steps.
const HUMAN_CHECKPOINT_STEPS = ["Diagnose", "Compound"];

export default function ApproachSection() {
  return (
    <section className="sn-page py-16 md:py-24">
      <div className="sn-container">
        <p className="sn-mono mb-3" style={{ color: "var(--sn-accent)" }}>The system</p>
        <h2 className="sn-h font-bold text-3xl md:text-[2.75rem] leading-tight max-w-3xl" style={{ color: "var(--sn-text)" }}>
          <TextReveal text="AI does the volume. People own the judgement." triggerOnView as="span" className="block" />
        </h2>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-12 rounded-[var(--sn-radius-md)] overflow-hidden"
          style={{ border: "1px solid var(--sn-line)" }}
        >
          {approachSteps.map((step, i) => (
            <Reveal key={step.index} delay={i * 0.1}>
              <div
                className="p-7 md:p-8 h-full border-r last:border-r-0"
                style={{ borderColor: "var(--sn-line)", background: "var(--sn-raised-2)" }}
              >
                <span className="sn-mono" style={{ color: "var(--sn-muted)" }}>
                  {step.index}
                </span>
                <h3 className="sn-h font-semibold text-xl mt-3.5" style={{ color: "var(--sn-text)" }}>
                  {step.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--sn-body)" }}>{step.detail}</p>
                {HUMAN_CHECKPOINT_STEPS.includes(step.name) && (
                  <span
                    className="sn-mono inline-block mt-4 px-2 py-1 rounded text-[0.6rem]"
                    style={{ background: "var(--sn-signal)", color: "var(--sn-on-accent)" }}
                  >
                    Human checkpoint
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
