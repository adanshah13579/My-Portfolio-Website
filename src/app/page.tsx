import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import TechMarquee from "@/components/TechMarquee";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TechMarquee />
        <Testimonials />
        <Work />
        <Services />
        <Process />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
