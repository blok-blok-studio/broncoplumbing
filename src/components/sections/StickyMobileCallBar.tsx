import { PHONE_DISPLAY, PHONE_HREF } from "@/config/site";
import { PhoneIcon, ChatIcon } from "@/components/icons";

export function StickyMobileCallBar() {
  return (
    <div className="md:hidden sticky-mobile-call">
      <div className="relative flex items-stretch">
        <a
          href={PHONE_HREF}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 px-3 text-white font-display uppercase tracking-wider text-[13px] cursor-pointer active:opacity-80 transition-opacity"
          aria-label={`Call Bronco Plumbing at ${PHONE_DISPLAY}`}
        >
          <PhoneIcon className="w-4 h-4 shrink-0" />
          <span className="truncate">Call {PHONE_DISPLAY}</span>
        </a>
        <span className="w-px bg-white/20 my-2.5" aria-hidden="true" />
        <a
          href="#contact"
          className="px-5 py-3.5 text-white font-display uppercase tracking-wider text-[13px] flex items-center gap-2 active:opacity-80 transition-opacity"
        >
          <ChatIcon className="w-4 h-4 shrink-0" />
          Quote
        </a>
      </div>
    </div>
  );
}
