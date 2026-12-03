import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import DeferredEffects from "@/components/DeferredEffects";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import MetaPixel from "@/components/analytics/MetaPixel";
import ImpactTag from "@/components/analytics/ImpactTag";
import PlausibleAnalytics from "@/components/analytics/PlausibleAnalytics";
import PreviewBanner from "@/components/shell/PreviewBanner";
import { SITE_URL, organizationJsonLd } from "@/lib/seo";
import { IS_PREVIEW } from "@/lib/preview";

// Signal Noir (brief section 4): Space Grotesk 500/600/700 for headings,
// Inter 400/500/600 for body, JetBrains Mono 400/500 for small uppercase
// labels. All three load through next/font (self-hosted, no layout shift,
// swapped in automatically by next/font's own font-display handling).
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Markoholics: AI-Native GTM Partner for Tech Founders",
    template: "%s | Markoholics",
  },
  description: "Markoholics is an AI-native GTM agency for Series A+ SaaS, tech, and AI startups, running strategy, content, and demand generation as one autonomous system.",
  metadataBase: new URL(SITE_URL),
  authors: [{ name: "The Markoholics Team", url: `${SITE_URL}/about` }],
  creator: "Markoholics",
  publisher: "Markoholics",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Markoholics: AI-Native GTM Partner for Tech Founders",
    description: "Markoholics is an AI-native GTM agency for Series A+ SaaS, tech, and AI startups, running strategy, content, and demand generation as one autonomous system.",
    url: SITE_URL,
    siteName: "Markoholics",
    type: "website",
  },
  other: {
    "impact-site-verification": "cc0f54b2-d4ce-4bd0-9edd-e17303aecf7f",
  },
  // Set GOOGLE_SITE_VERIFICATION in the environment with the meta-tag value
  // Search Console gives you (HTML tag verification method) to verify the
  // domain without editing this file again. Omitted entirely if unset, so
  // leaving it blank is a no-op rather than an empty tag.
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  robots: IS_PREVIEW
    ? { index: false, follow: false }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <GoogleAnalytics />
        <MetaPixel />
        <ImpactTag />
        <PlausibleAnalytics />
        <DeferredEffects />
        {/* reducedMotion="user" makes every framer-motion animation site-wide
            (fade-ups, hovers, count-ups) honour the OS prefers-reduced-motion
            setting automatically, with no per-component opt-in needed. */}
        <MotionConfig reducedMotion="user">
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionConfig>
        <PreviewBanner />
      </body>
    </html>
  );
}
