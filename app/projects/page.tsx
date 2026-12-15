import { ContactCtaSection } from "@/components/contact/ContactCtaSection";
import { NovinNosazFooter } from "@/components/footer/NovinNosazFooter";
import { QomProjectsMapSection } from "@/components/projects/QomProjectsMapSection";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-surface-light">
      <QomProjectsMapSection />
      <ContactCtaSection />
      <NovinNosazFooter />
    </main>
  );
}