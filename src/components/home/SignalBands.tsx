import Reveal from "@/components/Reveal";

interface SignalBand {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
}

// Teaser bands for the three new surfaces the Signal Noir brief calls for
// (micro-packages, Founder Focus, the dashboard demo). None of those pages
// exist on this branch yet, so these render as announcement-only cards with
// no outbound link, rather than linking to a 404. Once each page ships,
// wrap its `cta` in a <Link href="..."> here.
const BANDS: SignalBand[] = [
  {
    eyebrow: "Coming to this preview",
    title: "Micro Packages",
    body: "Three small, fixed-scope packages for founders who aren't ready for a full engagement yet. [PLACEHOLDER: final names and USD pricing pending.]",
    cta: "Details soon",
  },
  {
    eyebrow: "Coming to this preview",
    title: "Founder Focus",
    body: "A PR and interview surface for founders, with a free written tier and a paid live tier. [PLACEHOLDER: cap, pricing, and question set pending.]",
    cta: "Details soon",
  },
  {
    eyebrow: "Coming to this preview",
    title: "Dashboard Demo",
    body: "An illustrative look at how we track pipeline, approvals, and call quality for clients. [PLACEHOLDER: fictional data only.]",
    cta: "Details soon",
  },
];

export default function SignalBands() {
  return (
    <section className="section-pad bg-black border-t hairline">
      <div className="container-edge">
        <Reveal>
          <span className="eyebrow block mb-6">What&apos;s next</span>
          <h2 className="text-white font-display text-3xl md:text-4xl lg:text-5xl leading-tight max-w-3xl mb-16">
            New surfaces landing on this redesign.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-grey/10">
          {BANDS.map((band, i) => (
            <Reveal key={band.title} delay={i * 0.1}>
              <div className="flex flex-col h-full p-8 md:p-10 bg-black">
                <span className="eyebrow block mb-4" style={{ color: "var(--color-accent)" }}>
                  {band.eyebrow}
                </span>
                <h3 className="font-display text-xl md:text-2xl text-white mb-4">
                  {band.title}
                </h3>
                <p className="text-grey text-sm leading-relaxed flex-1">
                  {band.body}
                </p>
                <span className="eyebrow block mt-8 text-grey/50">
                  {band.cta}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
