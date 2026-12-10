import Contact from "@/components/Contact";
import FeaturedWork from "@/components/FeaturedWork";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ServicesOverview from "@/components/ServicesOverview";
import TechMarquee from "@/components/TechMarquee";
import Testimonials from "@/components/Testimonials";

/** Home: a short tour. Full project list lives on /work, full services on /services. */
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TechMarquee />
        <FeaturedWork />
        <ServicesOverview />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
