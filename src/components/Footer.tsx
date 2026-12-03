"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, CONTACT_EMAIL, socialLinks } from "@/lib/data";
import ObfuscatedEmail from "@/components/ObfuscatedEmail";
import AiCitationStack from "@/components/AiCitationStack";

const [CONTACT_EMAIL_USER, CONTACT_EMAIL_DOMAIN] = CONTACT_EMAIL.split("@");

// Env var per brief section 3: "Add a footer link 'Previously in GTM'
// using the env var NEXT_PUBLIC_NEWSLETTER_URL." Unset in this sandbox,
// so the link renders disabled rather than pointing at "#".
const NEWSLETTER_URL = process.env.NEXT_PUBLIC_NEWSLETTER_URL || "";

// Paid-campaign landing pages ship their own minimal footer inline and
// deliberately give visitors no exit route back into the rest of the site.
const FOOTER_FREE_ROUTES = ["/gtm-audit", "/free-gtm-audit"];

export default function Footer() {
  const pathname = usePathname();
  if (FOOTER_FREE_ROUTES.includes(pathname)) return null;

  return (
    <footer className="border-t" style={{ background: "var(--sn-raised)", borderColor: "var(--sn-line)" }}>
      <div className="sn-container py-20">
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-5">
            <span className="sn-h text-2xl block mb-4" style={{ color: "var(--sn-text)" }}>
              MARKOHOLICS
            </span>
            <p className="max-w-xs" style={{ color: "var(--sn-body)" }}>
              Building AI-native GTM engines for tech founders who can&apos;t
              afford to guess. Strategy, content, paid, and AI ops, run as
              one system.
            </p>
          </div>

          <div className="col-span-6 lg:col-span-3 lg:col-start-7 mt-10 lg:mt-0">
            <span className="sn-mono block mb-5" style={{ color: "var(--sn-muted)" }}>Navigate</span>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  data-cursor-hover
                  className="sn-footer-link transition-colors min-h-[32px] flex items-center"
                >
                  {link.label}
                </Link>
              ))}
              {NEWSLETTER_URL ? (
                <a
                  href={NEWSLETTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="sn-footer-link transition-colors min-h-[32px] flex items-center"
                >
                  Previously in GTM
                </a>
              ) : (
                <span
                  className="min-h-[32px] flex items-center"
                  style={{ color: "var(--sn-muted)" }}
                  title="Set NEXT_PUBLIC_NEWSLETTER_URL to enable this link"
                >
                  Previously in GTM
                </span>
              )}
            </div>
          </div>

          <div className="col-span-6 lg:col-span-3 mt-10 lg:mt-0">
            <span className="sn-mono block mb-5" style={{ color: "var(--sn-muted)" }}>Connect</span>
            <div className="flex flex-col gap-3">
              <ObfuscatedEmail
                user={CONTACT_EMAIL_USER}
                domain={CONTACT_EMAIL_DOMAIN}
                className="transition-colors text-sm"
              />
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="sn-footer-link transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20">
          <AiCitationStack />
        </div>

        <div
          className="mt-8 pt-8 border-t flex flex-col gap-4 text-sm"
          style={{ borderColor: "var(--sn-line)", color: "var(--sn-muted)" }}
        >
          <address className="not-italic" style={{ color: "var(--sn-muted)" }}>
            <span className="block">CREATIVE ENGINEERING ENTERPRISES PRIVATE LIMITED</span>
            <span className="block">
              D NO 22, 4th Floor Vijaya, Bank Colony 6 Cross Road, Banaswadi,
              Bangalore North, Bangalore- 560043, Karnataka
            </span>
            <span className="block">CIN: U62099KA2026PTC225694</span>
          </address>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <span>&copy; {new Date().getFullYear()} Markoholics. All rights reserved.</span>
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 md:text-right">
              <div className="flex gap-6">
                <Link href="/privacy" data-cursor-hover className="sn-footer-legal-link">
                  Privacy Policy
                </Link>
                <Link href="/terms" data-cursor-hover className="sn-footer-legal-link">
                  Terms of Service
                </Link>
              </div>
              <span>Built for companies that intend to win their category.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
