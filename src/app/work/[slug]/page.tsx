import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/CaseStudyView";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const ogImg = p.cover?.src || p.gallery?.[0]?.src || "/og.jpg";
  return {
    title: `${p.title} — ${p.subtitle}`,
    description: p.summary,
    openGraph: { images: [{ url: ogImg }] },
  };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <Navbar />
      <main id="main" className="pt-28 sm:pt-36">
        <CaseStudyView initialProject={p} nextProject={next} />
        <div className="h-24" />
      </main>
      <Footer />
    </>
  );
}
