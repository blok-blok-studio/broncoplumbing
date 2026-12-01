import type { Metadata, Viewport } from "next";
import { Oswald, Lato } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SERVICE_AREA, SERVICES } from "@/lib/data";
import { GOOGLE_ADS_ID, GOOGLE_ADS_CALL_CONVERSION_ID } from "@/lib/tracking";
import { PHONE_DISPLAY } from "@/config/site";
import { ClickTracking } from "@/components/shared/ClickTracking";
import "./globals.css";

const oswald = Oswald({
 variable: "--font-display",
 subsets: ["latin"],
 weight: ["500", "600", "700"],
 display: "swap",
});

const lato = Lato({
 variable: "--font-body",
 subsets: ["latin"],
 weight: ["300", "400", "700", "900"],
 display: "swap",
});

export const viewport: Viewport = {
 themeColor: "#0A0A0A",
 width: "device-width",
 initialScale: 1,
 viewportFit: "cover",
};

const siteUrl = "https://www.broncoplumbingdfw.com";

export const metadata: Metadata = {
 metadataBase: new URL(siteUrl),
 title: {
 default: "Bronco Plumbing | DFW Plumbing Company, Blue Mound TX",
 template: "%s | Bronco Plumbing",
 },
 description:
 "Licensed residential plumbing company serving the DFW Metroplex. Drain and sewer, water heaters, slab leaks, gas lines and whole-home re-pipes. Written estimates, fast dispatch.",
 keywords: [
  "plumber dfw",
  "plumber fort worth",
  "plumber blue mound tx",
  "plumber dallas fort worth",
  "plumber near me fort worth",
  "plumber near me dfw",
  "residential plumber dfw",
  "plumbing company dfw",
  "plumbing company fort worth",
  "licensed plumbing company dallas fort worth",
  "local plumber fort worth tx",
  "licensed plumber fort worth",
  "water heater installation dfw",
  "tankless water heater fort worth",
  "water heater repair fort worth",
  "drain cleaning fort worth",
  "hydro jetting dfw",
  "sewer line repair dfw",
  "sewer camera inspection dfw",
  "slab leak detection fort worth",
  "slab leak repair dfw",
  "gas line installation fort worth",
  "re-pipe specialist dfw",
  "whole home repipe fort worth",
  "water softener installation dfw",
  "emergency plumber dfw",
  "emergency plumber fort worth",
  "burst pipe repair dfw",
  ...SERVICE_AREA.map((city) => `plumber ${city.toLowerCase()} tx`),
  "bronco plumbing",
  "bronco plumbing dfw",
  "colton staley plumber",
  "financing available plumbing dfw",
  "service finance plumbing",
 ],
 authors: [{ name: "Colton Staley", url: siteUrl }],
 creator: "Bronco Plumbing",
 publisher: "Bronco Plumbing",
 robots: {
 index: true,
 follow: true,
 googleBot: {
 index: true,
 follow: true,
 "max-video-preview": -1,
 "max-image-preview": "large",
 "max-snippet": -1,
 },
 },
 openGraph: {
 type: "website",
 locale: "en_US",
 url: siteUrl,
 siteName: "Bronco Plumbing",
 title: "Bronco Plumbing | DFW Plumbing Company, Blue Mound TX",
 description:
 "Licensed residential plumbing company serving the DFW Metroplex. Drain and sewer, water heaters, slab leaks and re-pipes, with a written estimate before any work. Call (682) 540-5053.",
 images: [
 {
 url: "/og",
 width: 1200,
 height: 630,
 alt: "Bronco Plumbing. DFW Metroplex Plumber",
 type: "image/png",
 },
 ],
 },
 twitter: {
 card: "summary_large_image",
 title: "Bronco Plumbing | DFW Plumbing Company",
 description:
 "Licensed residential plumbing company serving the DFW Metroplex. Written estimates, licensed technicians, work backed by warranty.",
 images: ["/og"],
 },
 alternates: {
 canonical: siteUrl,
 },
 icons: {
 icon: [
 { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
 { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
 { url: "/favicon.ico", sizes: "any" },
 { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
 ],
 apple: "/apple-touch-icon.png",
 },
 manifest: "/manifest.json",
 category: "home services",
};

async function fetchGoogleRating(): Promise<{ rating: number; count: number } | null> {
 const apiKey = process.env.GOOGLE_PLACES_API_KEY;
 const placeId = process.env.GOOGLE_PLACE_ID;
 if (!apiKey || !placeId) return null;
 try {
 const res = await fetch(
 `https://places.googleapis.com/v1/places/${placeId}?fields=rating,userRatingCount&languageCode=en`,
 {
 headers: { "X-Goog-Api-Key": apiKey, "X-Goog-FieldMask": "rating,userRatingCount" },
 next: { revalidate: 3600 },
 },
 );
 if (!res.ok) return null;
 const data = await res.json();
 if (typeof data.rating !== "number" || typeof data.userRatingCount !== "number") return null;
 return { rating: data.rating, count: data.userRatingCount };
 } catch {
 return null;
 }
}

function buildJsonLd(rating: { rating: number; count: number } | null) {
 const business: Record<string, unknown> = {
 "@type": ["LocalBusiness", "Plumber"],
 "@id": `${siteUrl}/#business`,
 name: "Bronco Plumbing",
 alternateName: "Bronco Plumbing DFW",
 description:
 "Licensed residential plumbing company headquartered in Blue Mound, TX, serving the entire Dallas-Fort Worth Metroplex. Drain and sewer service with camera inspection before any quote, water heater installation, slab leak detection, gas line work, water softeners and whole-home re-pipes. Every job gets a written estimate before work begins and is backed by warranty.",
 url: siteUrl,
 image: `${siteUrl}/og`,
 logo: `${siteUrl}/logo.webp`,
 telephone: "+16825405053",
 address: {
 "@type": "PostalAddress",
 addressLocality: "Blue Mound",
 addressRegion: "TX",
 postalCode: "76131",
 addressCountry: "US",
 },
 areaServed: [
 ...SERVICE_AREA.map((name) => ({ "@type": "City", name })),
 { "@type": "AdministrativeArea", name: "Dallas-Fort Worth Metroplex" },
 ],
 serviceType: [
 "Drain Cleaning",
 "Hydro-Jetting",
 "Sewer Camera Inspection",
 "Sewer Line Repair",
 "Trenchless Sewer Line Repair",
 "Residential Plumbing Repair",
 "Water Heater Installation",
 "Tankless Water Heater Installation",
 "Slab Leak Detection",
 "Gas Line Installation",
 "Water Softener Installation",
 "Whole-Home Re-Piping",
 ],
 priceRange: "$$",
 openingHoursSpecification: {
 "@type": "OpeningHoursSpecification",
 dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
 opens: "00:00",
 closes: "23:59",
 },
 founder: { "@id": `${siteUrl}/#owner` },
 slogan: "Plumbing done right. Done once.",
 contactPoint: {
 "@type": "ContactPoint",
 telephone: "+16825405053",
 contactType: "customer service",
 areaServed: "US-TX",
 availableLanguage: "English",
 hoursAvailable: {
 "@type": "OpeningHoursSpecification",
 dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
 opens: "00:00",
 closes: "23:59",
 },
 },
 // One Offer per service, so search and AI agents can answer "does Bronco
 // do X" from structured data. Services with their own page link to it.
 hasOfferCatalog: {
 "@type": "OfferCatalog",
 name: "Plumbing services",
 itemListElement: SERVICES.map((svc) => ({
 "@type": "Offer",
 itemOffered: {
 "@type": "Service",
 name: svc.title,
 description: svc.blurb,
 ...(svc.href ? { url: `${siteUrl}${svc.href}` } : {}),
 },
 })),
 },
 knowsAbout: [
 "Expansive clay soil and sewer line failure in North Texas",
 "Sewer camera inspection",
 "Trenchless pipe lining and pipe bursting",
 "Slab leak detection",
 "Tank and tankless water heaters",
 "Water softening for hard North Texas water",
 ],
 sameAs: [
 "https://www.facebook.com/profile.php?id=61572233836011",
 "https://www.instagram.com/bronco_plumbing_dfw",
 ],
 };
 if (rating && rating.count > 0) {
 business.aggregateRating = {
 "@type": "AggregateRating",
 ratingValue: rating.rating.toFixed(1),
 reviewCount: rating.count,
 bestRating: "5",
 worstRating: "1",
 };
 }
 return {
 "@context": "https://schema.org",
 "@graph": [
 business,
 {
 "@type": "Person",
 "@id": `${siteUrl}/#owner`,
 name: "Colton Staley",
 jobTitle: "Founder",
 worksFor: { "@type": "LocalBusiness", "@id": `${siteUrl}/#business` },
 },
 {
 "@type": "WebSite",
 "@id": `${siteUrl}/#website`,
 url: siteUrl,
 name: "Bronco Plumbing",
 publisher: { "@type": "LocalBusiness", "@id": `${siteUrl}/#business` },
 inLanguage: "en-US",
 },
 ],
 };
}

export default async function RootLayout({
 children,
}: Readonly<{ children: React.ReactNode }>) {
 const rating = await fetchGoogleRating();
 const jsonLd = buildJsonLd(rating);
 return (
 <html lang="en">
 <head>
 {/* Google tag (gtag.js) */}
 <script async src="https://www.googletagmanager.com/gtag/js?id=G-SSKP6X0DSV" />
 <script
  dangerouslySetInnerHTML={{
  __html: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-SSKP6X0DSV');${
   GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ""
  }${
   GOOGLE_ADS_CALL_CONVERSION_ID
    ? `gtag('config', '${GOOGLE_ADS_CALL_CONVERSION_ID}', {'phone_conversion_number': '${PHONE_DISPLAY}'});`
    : ""
  }`,
  }}
 />
 <link rel="preconnect" href="https://maps.googleapis.com" />
 <link rel="preconnect" href="https://maps.gstatic.com" crossOrigin="anonymous" />
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
 />
 <meta name="geo.region" content="US-TX" />
 <meta name="geo.placename" content="Blue Mound, Texas" />
 <meta name="format-detection" content="telephone=no" />
 </head>
 <body className={`${oswald.variable} ${lato.variable} antialiased`}>
 <a
 href="#main"
 className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[var(--brand-blue)] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:outline-none focus:ring-2 focus:ring-white"
 >
 Skip to main content
 </a>
 <ClickTracking />
 <main id="main">{children}</main>
 <Analytics />
 <SpeedInsights />
 </body>
 </html>
 );
}
