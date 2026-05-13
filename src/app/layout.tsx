import type { Metadata, Viewport } from "next";
import { Oswald, Lato } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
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

const siteUrl = "https://broncoplumbing.com"; // Update when domain is live

export const metadata: Metadata = {
 metadataBase: new URL(siteUrl),
 title: {
 default: "Bronco Plumbing | DFW Plumber, Blue Mound TX",
 template: "%s | Bronco Plumbing",
 },
 description:
 "Owner-operated plumbing for the DFW Metroplex. Residential repair, water heaters, drain and sewer service, slab leaks, gas lines, and whole-home re-pipes. Honest pricing, fast response, the job done right the first time.",
 keywords: [
  "plumber dfw",
  "plumber fort worth",
  "plumber blue mound tx",
  "plumber dallas fort worth",
  "plumber near me fort worth",
  "plumber near me dfw",
  "residential plumber dfw",
  "owner operated plumber dfw",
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
  "plumber haslet tx",
  "plumber saginaw tx",
  "plumber keller tx",
  "plumber watauga tx",
  "plumber north richland hills tx",
  "plumber roanoke tx",
  "plumber southlake tx",
  "plumber grapevine tx",
  "plumber arlington tx",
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
 title: "Bronco Plumbing | DFW Plumber, Blue Mound TX",
 description:
 "Owner-operated plumbing serving the DFW Metroplex. Residential repair, water heaters, drain and sewer, re-pipes. Call (682) 540-5053.",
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
 title: "Bronco Plumbing | DFW Plumber",
 description:
 "Owner-operated plumbing for the DFW Metroplex. Honest pricing, fast response, the job done right the first time.",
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

const jsonLd = {
 "@context": "https://schema.org",
 "@graph": [
 {
 "@type": "Plumber",
 "@id": `${siteUrl}/#business`,
 name: "Bronco Plumbing",
 alternateName: "Bronco Plumbing DFW",
 description:
 "Owner-operated plumbing serving the entire DFW Metroplex. Residential plumbing repair, water heater installation, drain and sewer service, slab leak detection, gas line work, and whole-home re-pipes.",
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
 { "@type": "City", name: "Blue Mound" },
 { "@type": "City", name: "Fort Worth" },
 { "@type": "City", name: "Dallas" },
 { "@type": "City", name: "Arlington" },
 { "@type": "City", name: "Saginaw" },
 { "@type": "City", name: "Haslet" },
 { "@type": "City", name: "Keller" },
 { "@type": "City", name: "Watauga" },
 { "@type": "AdministrativeArea", name: "Dallas-Fort Worth Metroplex" },
 ],
 serviceType: [
 "Residential Plumbing Repair",
 "Water Heater Installation",
 "Tankless Water Heater Installation",
 "Drain Cleaning",
 "Hydro-Jetting",
 "Sewer Camera Inspection",
 "Sewer Line Repair",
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
 sameAs: [
 "https://www.facebook.com/profile.php?id=61572233836011",
 "https://www.instagram.com/bronco_plumbing_dfw",
 ],
 },
 {
 "@type": "Person",
 "@id": `${siteUrl}/#owner`,
 name: "Colton Staley",
 jobTitle: "Owner & Master Plumber",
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
 {
 "@type": "FAQPage",
 "@id": `${siteUrl}/#faq`,
 mainEntity: [
 {
 "@type": "Question",
 name: "What areas of DFW does Bronco Plumbing serve?",
 acceptedAnswer: {
 "@type": "Answer",
 text: "We serve the entire DFW Metroplex including Fort Worth, Dallas, Arlington, Blue Mound, Saginaw, Haslet, Keller, Watauga, and the surrounding cities. Call (682) 540-5053 to confirm your address.",
 },
 },
 {
 "@type": "Question",
 name: "Do you offer free estimates?",
 acceptedAnswer: {
 "@type": "Answer",
 text: "Yes. We give upfront, written estimates before any work starts so you know exactly what the job costs.",
 },
 },
 {
 "@type": "Question",
 name: "Is Bronco Plumbing licensed and insured?",
 acceptedAnswer: {
 "@type": "Answer",
 text: "Yes. Bronco Plumbing is fully licensed and insured in the state of Texas.",
 },
 },
 {
 "@type": "Question",
 name: "Do you handle emergency plumbing calls?",
 acceptedAnswer: {
 "@type": "Answer",
 text: "Burst pipes, no hot water, sewer back-ups. Call (682) 540-5053 and we'll get to you fast. Owner-operated means your call goes straight to the plumber.",
 },
 },
 {
 "@type": "Question",
 name: "Do you install tankless water heaters?",
 acceptedAnswer: {
 "@type": "Answer",
 text: "Yes. We install tank and tankless water heaters from all major brands and can help you decide which is right for your home and family size.",
 },
 },
 {
 "@type": "Question",
 name: "Do you offer financing?",
 acceptedAnswer: {
 "@type": "Answer",
 text: "Yes. We offer financing through Service Finance and Hearth Financial for larger jobs like re-pipes, water heater replacements, and slab leak repairs. Ask us for details when you get your estimate.",
 },
 },
 {
 "@type": "Question",
 name: "How fast can you get out here?",
 acceptedAnswer: {
 "@type": "Answer",
 text: "Most DFW calls get same-day or next-day service. Emergencies jump the line. The fastest way to get a real ETA is to pick up the phone.",
 },
 },
 ],
 },
 ],
};

export default function RootLayout({
 children,
}: Readonly<{ children: React.ReactNode }>) {
 return (
 <html lang="en">
 <head>
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
 />
 <meta name="geo.region" content="US-TX" />
 <meta name="geo.placename" content="Blue Mound, Texas" />
 </head>
 <body className={`${oswald.variable} ${lato.variable} antialiased`}>
 <a
 href="#main"
 className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[var(--brand-blue)] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:outline-none focus:ring-2 focus:ring-white"
 >
 Skip to main content
 </a>
 <main id="main">{children}</main>
 <Analytics />
 <SpeedInsights />
 </body>
 </html>
 );
}
