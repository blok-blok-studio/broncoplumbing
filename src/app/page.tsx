import { ScrollProgress } from "@/components/sections/ScrollProgress";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
import { PhotoBanner } from "@/components/sections/PhotoBanner";
import { Financing } from "@/components/sections/Financing";
import { Why } from "@/components/sections/Why";
import { Testimonials } from "@/components/sections/Testimonials";
import { About } from "@/components/sections/About";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { Newsletter } from "@/components/sections/Newsletter";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { StickyMobileCallBar } from "@/components/sections/StickyMobileCallBar";
import { FAQS } from "@/lib/data";
import { SITE_URL } from "@/config/site";

/**
 * FAQPage schema lives here rather than in the root layout so that each route
 * carries at most one. The campaign landing pages publish their own, and two
 * FAQPage entities on a single URL is a conflict Google resolves arbitrarily.
 */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ScrollProgress />
      <Header />
      <Hero />
      <TrustStrip />
      {/* Rhythm: open dark section, light panel, open dark, photo panel,
          light panel, and so on. Never two of the same kind in a row. */}
      <Testimonials />
      <Services />
      <Why />
      <PhotoBanner />
      <About />
      <Gallery />
      <Financing />
      <ServiceArea />
      <FAQ />
      <Contact />
      <Newsletter />
      <Footer />
      <StickyMobileCallBar />
    </>
  );
}
