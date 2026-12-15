import { ContactCtaSection } from "@/components/contact/ContactCtaSection";
import { NovinNosazFooter } from "@/components/footer/NovinNosazFooter";
import { ProjectsPageContent } from "@/components/projects/ProjectsPageContent";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-surface-light">
      <ProjectsPageContent />
      <ContactCtaSection />
      <NovinNosazFooter />
    </main>
  );
}