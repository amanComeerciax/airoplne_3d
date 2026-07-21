import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TakeoffSection from "@/components/TakeoffSection";
import WorksSection from "@/components/WorksSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <TakeoffSection />
      <Hero />
      <WorksSection />
      <ServicesSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
