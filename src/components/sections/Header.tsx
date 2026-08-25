"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { PHONE_DISPLAY, PHONE_HREF } from "@/config/site";
import { PhoneIcon } from "@/components/icons";

function useSmoothScroll() {
  return useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 112;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
  }, []);
}

const NAV_LINKS = [
  { id: "services", label: "Services" },
  { id: "why", label: "Why Bronco" },
  { id: "about", label: "About" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0.7, 0.95]);
  const backgroundColor = useTransform(bgOpacity, (v) => `rgba(10, 10, 10, ${v})`);
  const scrollTo = useSmoothScroll();
  // The section anchors only exist on the homepage. Anywhere else (the campaign
  // landing pages, /thank-you, /blog) they have to navigate home first, or the
  // nav silently does nothing.
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <motion.header
      style={{ backgroundColor }}
      className="header-blur fixed top-0 left-0 right-0 z-50 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
        <a
          href={isHome ? "#top" : "/"}
          onClick={(e) => {
            if (!isHome) return;
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 cursor-pointer group min-w-0"
        >
          <motion.div
            whileHover={{ rotate: -8, scale: 1.06 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="shrink-0"
          >
            <Image
              src="/logo.webp"
              alt="Bronco Plumbing"
              width={64}
              height={64}
              className="h-12 w-12 sm:h-14 sm:w-14 object-contain"
              priority
            />
          </motion.div>
          <span className="font-display text-base sm:text-xl tracking-wide whitespace-nowrap truncate">
            <span className="text-chrome hidden xs:inline">BRONCO </span>
            <span className="text-chrome xs:hidden">B </span>
            <span className="text-[color:var(--brand-blue-bright)]">PLUMBING</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/80">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={isHome ? `#${link.id}` : `/#${link.id}`}
              onClick={(e) => {
                if (!isHome) return;
                e.preventDefault();
                scrollTo(link.id);
              }}
              className="relative hover:text-white transition-colors cursor-pointer group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[color:var(--brand-blue-bright)] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <Link
            href="/services/sewer-repair"
            className="relative hover:text-white transition-colors cursor-pointer group"
          >
            Sewer Repair
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[color:var(--brand-blue-bright)] group-hover:w-full transition-all duration-300" />
          </Link>
          <Link
            href="/blog"
            className="relative hover:text-white transition-colors cursor-pointer group"
          >
            Blog
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[color:var(--brand-blue-bright)] group-hover:w-full transition-all duration-300" />
          </Link>
        </nav>

        <motion.a
          href={PHONE_HREF}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="btn-cta px-3 sm:px-4 py-2 rounded text-xs sm:text-sm flex items-center gap-2 shrink-0"
          aria-label={`Call Bronco Plumbing at ${PHONE_DISPLAY}`}
        >
          <PhoneIcon className="w-4 h-4" />
          <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
          <span className="sm:hidden">Call</span>
        </motion.a>
      </div>
    </motion.header>
  );
}
