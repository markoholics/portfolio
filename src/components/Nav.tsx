"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, PRIMARY_NAV_LABELS } from "@/lib/data";
import LogoMark from "@/components/LogoMark";
import { trackEvent } from "@/lib/analytics";

// Paid-campaign landing pages render their own hero/logo and deliberately
// give visitors no exit route back into the rest of the site.
const NAV_FREE_ROUTES = ["/gtm-audit", "/free-gtm-audit"];

const primaryLinks = navLinks.filter((l) => PRIMARY_NAV_LABELS.includes(l.label));
const moreLinks = navLinks.filter((l) => !PRIMARY_NAV_LABELS.includes(l.label));

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!moreOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  const closeMenu = () => setOpen(false);

  if (NAV_FREE_ROUTES.includes(pathname)) return null;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[900] transition-all duration-300 border-b ${
        scrolled ? "border-[var(--sn-line)]" : "border-transparent"
      }`}
      style={{ background: scrolled ? "rgba(9,9,11,0.92)" : "transparent", backdropFilter: scrolled ? "blur(14px)" : "none" }}
    >
      <div className="sn-container flex items-center justify-between gap-4 h-20">
        <Link
          href="/"
          data-cursor-hover
          className="shrink-0 sn-h text-lg tracking-tight flex items-center gap-2"
          style={{ color: "var(--sn-text)" }}
        >
          <span className="sn-dot sn-pulse" style={{ background: "var(--sn-accent)" }} aria-hidden="true" />
          <LogoMark text="MARKOHOLICS" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-[14px] xl:gap-6 2xl:gap-8">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-cursor-hover
              className="sn-nav-link whitespace-nowrap text-[0.85rem] transition-colors duration-200"
              style={{ color: pathname === link.href ? "var(--sn-text)" : "var(--sn-body)" }}
            >
              {link.label}
            </Link>
          ))}

          <div className="relative" ref={moreRef}>
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((v) => !v)}
              data-cursor-hover
              className="sn-nav-link flex items-center gap-1 text-[0.85rem]"
              style={{ color: "var(--sn-body)" }}
            >
              More
              <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true" className={`transition-transform ${moreOpen ? "rotate-180" : ""}`}>
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  role="menu"
                  className="absolute right-0 top-full mt-2 min-w-[200px] sn-card py-2 shadow-xl"
                  style={{ background: "var(--sn-raised)" }}
                >
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      role="menuitem"
                      data-cursor-hover
                      onClick={() => setMoreOpen(false)}
                      className="block px-4 py-2.5 text-sm hover:bg-white/5 transition-colors"
                      style={{ color: "var(--sn-body)" }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            data-cursor-hover
            className="sn-btn sn-btn-outline whitespace-nowrap text-[0.78rem] px-4 py-2"
          >
            Book a Call
          </Link>
          <Link
            href="/gtm-index"
            data-cursor-hover
            className="sn-btn sn-btn-solid whitespace-nowrap text-[0.78rem] px-4 py-2"
            onClick={() => trackEvent("cta_audit_click", { from: "nav" })}
          >
            Run my free GTM Index
          </Link>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="lg:hidden flex flex-col gap-1.5 w-11 h-11 items-center justify-center"
          aria-label="Open menu"
        >
          <span className="h-px w-7" style={{ background: "var(--sn-text)" }} />
          <span className="h-px w-7" style={{ background: "var(--sn-text)" }} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[950] flex flex-col overflow-y-auto"
            style={{ background: "var(--sn-ground)" }}
          >
            <div className="sn-container flex items-center justify-between h-20 shrink-0">
              <span className="sn-h text-lg" style={{ color: "var(--sn-text)" }}>MARKOHOLICS</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-2xl w-11 h-11 flex items-center justify-center"
                style={{ color: "var(--sn-text)" }}
              >
                &times;
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center sn-container gap-3 py-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="sn-h text-3xl block py-1 min-h-[44px]"
                    style={{ color: "var(--sn-text)" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * navLinks.length, duration: 0.4 }}
                className="flex flex-col gap-3 mt-6"
              >
                <Link href="/gtm-index" onClick={closeMenu} className="sn-btn sn-btn-solid">
                  Run my free GTM Index
                </Link>
                <Link href="/contact" onClick={closeMenu} className="sn-btn sn-btn-outline">
                  Book a Strategy Call
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
