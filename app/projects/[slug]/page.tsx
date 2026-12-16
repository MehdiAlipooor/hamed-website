import { ContactCtaSection } from "@/components/contact/ContactCtaSection";
import { NovinNosazFooter } from "@/components/footer/NovinNosazFooter";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/components/projects/projectsCatalog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "پروژه یافت نشد — نوین‌ساز" };
  return {
    title: `${project.title} — نوین‌ساز`,
    description: project.overview[0],
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-surface-light">
      <ProjectDetailView project={project} />
      <ContactCtaSection />
      <NovinNosazFooter />
    </main>
  );
}