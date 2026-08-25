import { PHONE_HREF } from "@/config/site";

/**
 * Phone link that attributes its tap to a specific place in the funnel.
 *
 * Deliberately has no onClick. The conversion is fired by the site-wide
 * ClickTracking listener, which catches every tel: link on the site through
 * one delegated handler. This component's only job is to declare where the tap
 * happened, via data-call-source, so the event carries useful attribution.
 *
 * Keeping all firing in one place means there is exactly one code path for a
 * call conversion, so a link can neither be missed nor counted twice.
 *
 * A server component: nothing here needs the client bundle.
 */
export function CallLink({
  source,
  className,
  children,
  ariaLabel,
}: {
  source: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href={PHONE_HREF}
      className={className}
      aria-label={ariaLabel}
      data-call-source={source}
    >
      {children}
    </a>
  );
}
