import type { Metadata } from "next";
import MicroPackagesContent from "@/components/micro-packages/MicroPackagesContent";
import { webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Micro Packages",
  description:
    "Three small, fixed-scope packages for founders not ready for a full GTM engagement: Founder Voice, Done With You, and Do It Yourself.",
  alternates: { canonical: "/micro-packages" },
};

export default function MicroPackagesPage() {
  return (
    <>
      <MicroPackagesContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "Micro Packages | Markoholics",
              description: metadata.description as string,
              path: "/micro-packages",
            })
          ),
        }}
      />
    </>
  );
}
