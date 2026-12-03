import Link from "next/link";
import { proofMetrics, caseStudies, clients } from "@/lib/data";
import { featuredTestimonial } from "@/components/home/Testimonial";
import AnimatedCounter from "@/components/AnimatedCounter";
import Reveal from "@/components/Reveal";

// Brief section 5: "Proof: the existing case study figures and
// testimonial, as is, plus logo placeholders." All figures below are the
// site's existing, real proofMetrics/case-study data (src/lib/data.ts) --
// unchanged. The client-supplied mockup's own proof numbers ($500K+,
// 10%, 360+, each flagged "confirm client approval before publishing")
// are NOT used here: brief section 2 protects today's real proof figures
// and forbids inventing or substituting new ones, which overrides the
// mockup for this content (its *visual* card styling is still reused).
export default function Proof() {
  return (
    <section id="proof" className="sn-page py-16 md:py-24 border-t" style={{ borderColor: "var(--sn-line)" }}>
      <div className="sn-container">
        <p className="sn-mono mb-3" style={{ color: "var(--sn-accent)" }}>Proof</p>
        <h2 className="sn-h font-bold text-3xl md:text-[2.75rem] leading-tight max-w-3xl" style={{ color: "var(--sn-text)" }}>
          Numbers from real engagements.
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {proofMetrics.map((metric, i) => (
            <Reveal key={metric.label} delay={i * 0.08}>
              <div className="sn-card p-6">
                <div className="sn-h font-bold text-3xl md:text-4xl" style={{ color: "var(--sn-accent)" }}>
                  <AnimatedCounter value={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
                </div>
                <p className="sn-mono mt-2 text-[0.6rem]" style={{ color: "var(--sn-muted)" }}>{metric.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="text-xs mt-5" style={{ color: "var(--sn-muted)" }}>
          Aggregate figures across active and completed client engagements. All engagements are outcome-based, not time-based.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
          {caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/work/${cs.slug}`}
              data-cursor-hover
              className="sn-card p-7 md:p-8 block"
            >
              <h3 className="sn-h font-semibold text-2xl" style={{ color: "var(--sn-text)" }}>{cs.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--sn-body)" }}>{cs.oneLiner}</p>
              <div className="flex flex-wrap gap-4 mt-4">
                {cs.results.slice(0, 2).map((r) => (
                  <span key={r.label} className="text-sm" style={{ color: "var(--sn-signal)" }}>
                    <strong>{r.value}</strong>{" "}
                    <span style={{ color: "var(--sn-muted)" }}>{r.label}</span>
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>

        <Reveal delay={0.1}>
          <blockquote
            className="sn-h text-xl md:text-2xl leading-snug mt-12 max-w-3xl"
            style={{ color: "var(--sn-text)" }}
          >
            &ldquo;{featuredTestimonial.quote.text}&rdquo;
          </blockquote>
          <p className="sn-mono mt-5" style={{ color: "var(--sn-muted)" }}>
            {featuredTestimonial.quote.attribution}
          </p>
        </Reveal>

        <div className="flex flex-wrap gap-3 mt-10" aria-label="Client and partner logos, placeholders pending real logo files">
          {clients.map((c) => (
            <span key={c.slug} className="sn-mono rounded-[var(--sn-radius-sm)] px-4 py-3" style={{ border: "1px solid var(--sn-line-strong)", color: "var(--sn-muted)" }}>
              {c.name}
            </span>
          ))}
          {["[CLIENT LOGO]", "[PARTNER LOGO]", "[PARTNER LOGO]"].map((ph, i) => (
            <span
              key={`${ph}-${i}`}
              className="sn-mono rounded-[var(--sn-radius-sm)] px-4 py-3 text-center"
              style={{ border: "1px dashed var(--sn-line-strong)", color: "var(--sn-muted)" }}
            >
              {ph}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
