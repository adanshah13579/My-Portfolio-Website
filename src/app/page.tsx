import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LiveApps from "@/components/LiveApps";
import Navbar from "@/components/Navbar";
import Systems from "@/components/Systems";
import TechMarquee from "@/components/TechMarquee";
import Testimonials from "@/components/Testimonials";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TechMarquee />
        <LiveApps />
        <Testimonials />
        <Experience />
        <Systems />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
