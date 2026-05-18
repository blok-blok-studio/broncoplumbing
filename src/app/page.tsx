import { ScrollProgress } from "@/components/sections/ScrollProgress";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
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
import { SectionBridge } from "@/components/shared/SectionBridge";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <Hero />
      <TrustStrip />
      <SectionBridge variant="dark-to-blue" />
      <Marquee />
      <SectionBridge variant="blue-to-light" />
      <Services />
      <Gallery />
      <Financing />
      <SectionBridge variant="light-to-dark" />
      <Why />
      <SectionBridge variant="dark-to-light" />
      <Testimonials />
      <About />
      <SectionBridge variant="light-to-dark" />
      <ServiceArea />
      <Newsletter />
      <SectionBridge variant="dark-to-light" />
      <FAQ />
      <Contact />
      <SectionBridge variant="light-to-dark-final" />
      <Footer />
      <StickyMobileCallBar />
    </>
  );
}
