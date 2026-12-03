import { partnerStackLogos } from "@/lib/data";
import Reveal from "@/components/Reveal";
import PartnerLogo from "@/components/home/PartnerLogo";

export default function PartnerStack() {
  return (
    <section id="partner-stack" className="section-pad py-20! border-b" style={{ background: "var(--sn-ground)", borderColor: "var(--sn-line)" }}>
      <div className="container-edge">
        <Reveal>
          <span className="sn-mono block text-center mb-10" style={{ color: "var(--sn-muted)" }}>Partner Stack</span>
        </Reveal>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {partnerStackLogos.map((partner, i) => (
            <Reveal key={partner.name} delay={i * 0.08}>
              <PartnerLogo partner={partner} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
