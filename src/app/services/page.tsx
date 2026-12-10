import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Process from "@/components/Process";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services",
  description: "Web apps, mobile apps, marketplaces, ERPs, business websites and dedicated engineering by Shah Software Agency.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          crumb="Services"
          title={
            <>
              Services built around <span className="gold-gradient">your business.</span>
            </>
          }
          sub="From the first call to App Store launch and beyond: what we build, how we work, and the stack we build it with."
        />
        <Services />
        <Process />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
