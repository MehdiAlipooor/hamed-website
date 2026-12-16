import { ContactCtaSection } from "@/components/contact/ContactCtaSection";
import { NovinNosazFooter } from "@/components/footer/NovinNosazFooter";
import { ProjectsListSection } from "@/components/projects/ProjectsListSection";
import { ProjectsPageChrome } from "@/components/projects/ProjectsPageChrome";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-surface-light">
      <ProjectsPageChrome />
      <ProjectsListSection />
      <ContactCtaSection />
      <NovinNosazFooter />
    </main>
  );
}