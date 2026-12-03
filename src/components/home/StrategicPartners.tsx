import { strategicPartners } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function StrategicPartners() {
  return (
    <section className="section-pad py-20! border-y" style={{ background: "var(--sn-ground)", borderColor: "var(--sn-line)" }}>
      <div className="container-edge">
        <Reveal>
          <span className="sn-mono block text-center mb-10" style={{ color: "var(--sn-muted)" }}>Strategic Partners</span>
        </Reveal>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {strategicPartners.map((partner, i) => {
            const content = (
              <div className="glass-panel flex items-center justify-center h-24 md:h-28 px-10 transition-colors group-hover:border-white/30">
                <span className="font-display text-xl md:text-2xl text-mist tracking-tight text-center no-underline transition-colors group-hover:text-white">
                  {partner.name}
                </span>
              </div>
            );
            return (
              <Reveal key={partner.name} delay={i * 0.08}>
                {partner.href ? (
                  <a
                    href={partner.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-hover
                    className="group block no-underline"
                    aria-label={`${partner.name}: ${partner.description}`}
                  >
                    {content}
                  </a>
                ) : (
                  <div aria-label={`${partner.name}: ${partner.description}`}>{content}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
