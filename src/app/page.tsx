import dynamic from "next/dynamic";
import { ScrollProgress } from "@/components/sections/ScrollProgress";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
import { Financing } from "@/components/sections/Financing";
import { Why } from "@/components/sections/Why";
import { About } from "@/components/sections/About";
import { SectionBridge } from "@/components/shared/SectionBridge";
import { StickyMobileCallBar } from "@/components/sections/StickyMobileCallBar";

const Testimonials = dynamic(() => import("@/components/sections/Testimonials").then((m) => ({ default: m.Testimonials })));
const ServiceArea = dynamic(() => import("@/components/sections/ServiceArea").then((m) => ({ default: m.ServiceArea })));
const Newsletter = dynamic(() => import("@/components/sections/Newsletter").then((m) => ({ default: m.Newsletter })));
const FAQ = dynamic(() => import("@/components/sections/FAQ").then((m) => ({ default: m.FAQ })));
const Contact = dynamic(() => import("@/components/sections/Contact").then((m) => ({ default: m.Contact })));
const Footer = dynamic(() => import("@/components/sections/Footer").then((m) => ({ default: m.Footer })));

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
