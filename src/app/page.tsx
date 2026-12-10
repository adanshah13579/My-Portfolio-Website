import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LiveApps from "@/components/LiveApps";
import Navbar from "@/components/Navbar";
import Systems from "@/components/Systems";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <LiveApps />
        <Work />
        <Systems />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

