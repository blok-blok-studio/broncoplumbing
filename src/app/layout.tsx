import type { Metadata } from "next";
import { Anton, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const anton = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const siteUrl = "https://broncoplumbing.com"; // Update when domain is live

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bronco Plumbing | DFW Plumber — Blue Mound, TX",
    template: "%s | Bronco Plumbing",
  },
  description:
    "Owner-operated plumbing for the DFW Metroplex. Residential repair, water heaters, drain & sewer, and re-pipes. Honest pricing, fast response, done right the first time.",
  keywords: [
    "plumber dfw",
    "plumber fort worth",
    "plumber blue mound tx",
    "plumber dallas fort worth",
    "residential plumber dfw",
    "water heater installation dfw",
    "drain cleaning fort worth",
    "sewer line repair dfw",
    "tankless water heater fort worth",
    "re-pipe specialist dfw",
    "emergency plumber dfw",
    "bronco plumbing",
    "colton staley plumber",
    "plumber haslet tx",
    "plumber saginaw tx",
    "plumber keller tx",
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
    title: "Bronco Plumbing | DFW Plumber — Blue Mound, TX",
    description:
      "Owner-operated plumbing serving the DFW Metroplex. Residential repair, water heaters, drain & sewer, re-pipes. Call (682) 540-5053.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bronco Plumbing — DFW Metroplex Plumber",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bronco Plumbing | DFW Plumber",
    description:
      "Owner-operated plumbing for the DFW Metroplex. Honest pricing, fast response, done right the first time.",
    images: ["/og-image.png"],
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
        "Owner-operated plumbing serving the entire DFW Metroplex. Residential plumbing repair, water heater installation, drain & sewer service, and whole-home re-pipes.",
      url: siteUrl,
      image: `${siteUrl}/og-image.png`,
      logo: `${siteUrl}/logo.png`,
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
        "Sewer Line Repair",
        "Whole-Home Re-Piping",
        "Gas Line Installation",
      ],
      priceRange: "$$",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "07:00",
        closes: "19:00",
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
            text: "We serve the entire DFW Metroplex — Fort Worth, Dallas, Arlington, Blue Mound, Saginaw, Haslet, Keller, Watauga, and surrounding cities. Call (682) 540-5053 to confirm your address.",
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
            text: "Burst pipes, no hot water, sewer back-ups — call (682) 540-5053 and we'll get to you fast. Owner-operated means your call goes straight to the plumber.",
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
        <meta name="theme-color" content="#0A0A0A" />
        <meta name="geo.region" content="US-TX" />
        <meta name="geo.placename" content="Blue Mound, Texas" />
      </head>
      <body className={`${anton.variable} ${manrope.variable} antialiased`}>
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
