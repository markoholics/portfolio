import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import SignalTicker from "@/components/home/SignalTicker";
import StrategicPartners from "@/components/home/StrategicPartners";
import PartnerStack from "@/components/home/PartnerStack";
import ProblemSection from "@/components/home/ProblemSection";
import ServicesSection from "@/components/home/ServicesSection";
import MicroPackagesBand from "@/components/home/MicroPackagesBand";
import ApproachSection from "@/components/home/ApproachSection";
import DashboardTeaser from "@/components/home/DashboardTeaser";
import Proof from "@/components/home/Proof";
import { featuredTestimonial } from "@/components/home/Testimonial";
import FounderFocusStrip from "@/components/home/FounderFocusStrip";
import FitFilter from "@/components/home/FitFilter";
import RoundtableTeaser from "@/components/home/RoundtableTeaser";
import AuditHandoffBand from "@/components/home/AuditHandoffBand";
import FAQSection from "@/components/home/FAQSection";
import { reviewJsonLd } from "@/lib/seo";

// Brief section 5: the new H1 is "Pipeline you can watch being built.",
// but the existing line "Building AI-Native GTM Engines for Tech
// Founders." must stay in the title/meta description to protect its
// search ranking. `absolute` bypasses the root layout's "%s | Markoholics"
// title template so this exact string lands in <title> unmodified.
export const metadata: Metadata = {
  title: {
    absolute: "Markoholics: Building AI-Native GTM Engines for Tech Founders",
  },
  description:
    "Markoholics builds AI-Native GTM Engines for Tech Founders: signal-led outbound and founder brand for funded tech teams in India and the US, with a live dashboard and a person approving every message.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Markoholics: Building AI-Native GTM Engines for Tech Founders",
    description:
      "Signal-led outbound and founder brand for funded tech teams in India and the US. A person approves every message. Every deal sits on a live dashboard.",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <SignalTicker />
      <StrategicPartners />
      <PartnerStack />
      <ProblemSection />
      <ServicesSection />
      <MicroPackagesBand />
      <ApproachSection />
      <DashboardTeaser />
      <Proof />
      <FounderFocusStrip />
      <FitFilter />
      <RoundtableTeaser />
      <AuditHandoffBand />
      <FAQSection />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            reviewJsonLd({
              authorName: featuredTestimonial.quote.attribution,
              reviewBody: featuredTestimonial.quote.text,
            })
          ),
        }}
      />
    </>
  );
}
