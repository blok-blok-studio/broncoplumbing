import Image from "next/image";
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF, FB_URL, IG_URL } from "@/config/site";
import { FacebookIcon, InstagramIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="bg-[color:var(--brand-black)] text-white border-t border-white/5 relative overflow-hidden pb-20 md:pb-0">
      <div className="divider-pipe absolute top-0 left-0 right-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 relative">
        <div className="grid md:grid-cols-12 gap-4 sm:gap-7 items-start">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <Image src="/logo.webp" alt="Bronco Plumbing" width={48} height={48} className="h-12 w-12 object-contain" />
              <span className="font-display text-xl tracking-wide">
                <span className="text-chrome">BRONCO </span>
                <span className="text-[color:var(--brand-blue-bright)]">PLUMBING</span>
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Licensed plumbing for the DFW Metroplex. Honest pricing, real fixes, Texas-tough work.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/50 mb-3">Contact</div>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={PHONE_HREF} className="hover:text-[color:var(--brand-blue-bright)] transition-colors cursor-pointer">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="text-white/60">Blue Mound, TX</li>
              <li className="text-white/60">Available 24/7</li>
              <li>
                <a href={FB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[color:var(--brand-blue-bright)] transition-colors inline-flex items-center gap-2 cursor-pointer">
                  <FacebookIcon className="w-4 h-4" /> Facebook
                </a>
              </li>
              <li>
                <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[color:var(--brand-blue-bright)] transition-colors inline-flex items-center gap-2 cursor-pointer">
                  <InstagramIcon className="w-4 h-4" /> Instagram
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/50 mb-3">Services</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Residential plumbing repair</li>
              <li>Water heaters · tank & tankless</li>
              <li>Drain cleaning · sewer line</li>
              <li>Slab leak detection</li>
              <li>Gas lines · water softeners</li>
              <li>Re-pipes · up to 15-yr warranty</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-8 sm:mt-10 pt-5 sm:pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 text-xs text-white/40">
          <p className="whitespace-nowrap">© {new Date().getFullYear()} Bronco Plumbing · Blue Mound, TX</p>
          {/* flex-wrap plus whitespace-nowrap on each item: the row wraps
              between links instead of breaking "Privacy Policy" or "Site by
              Blok Blok Studio" across two lines, which looked ragged on
              narrow screens. */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="whitespace-nowrap">Licensed &amp; insured in Texas</p>
            <Link href="/blog" className="whitespace-nowrap hover:text-white/70 transition-colors">Blog</Link>
            <a href="/privacy" className="whitespace-nowrap hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="/terms" className="whitespace-nowrap hover:text-white/70 transition-colors">Terms</a>
            <a href="https://www.blokblokstudio.com" target="_blank" rel="noopener" className="whitespace-nowrap hover:text-white/70 transition-colors">Site by Blok Blok Studio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
