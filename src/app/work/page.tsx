import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Work from "@/components/Work";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Web platforms, mobile apps, marketplaces and ERPs designed, built and launched by Shah Software Agency.",
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          crumb="Work"
          title={
            <>
              Products we&apos;ve <span className="gold-gradient">shipped.</span>
            </>
          }
          sub={`${projects.length} projects across marketplaces, mobile apps, web platforms and ERPs. Filter by type, open a case study, or visit the live link.`}
        />
        <Work heading={false} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
