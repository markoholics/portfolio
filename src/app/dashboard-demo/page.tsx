import type { Metadata } from "next";
import DashboardDemoContent from "@/components/dashboard-demo/DashboardDemoContent";
import { webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Dashboard Demo",
  description:
    "An illustrative demo of the live client scoreboard: pipeline, approval queue and call quality. Fictional sample data.",
  alternates: { canonical: "/dashboard-demo" },
};

export default function DashboardDemoPage() {
  return (
    <>
      <DashboardDemoContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              name: "Dashboard Demo | Markoholics",
              description: metadata.description as string,
              path: "/dashboard-demo",
            })
          ),
        }}
      />
    </>
  );
}
