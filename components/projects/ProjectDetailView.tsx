import Image from "next/image";
import Link from "next/link";
import type { ProjectCatalogEntry } from "./projectsCatalog";
import { ProjectsPageChrome } from "./ProjectsPageChrome";

export function ProjectDetailView({ project }: { project: ProjectCatalogEntry }) {
  return (
    <>
      <ProjectsPageChrome backHref="/projects" backLabel="همه پروژه‌ها" />

      <article>
        <div className="projects-detail-hero">
          <Image
            src={project.image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="projects-detail-hero-overlay" aria-hidden />
          <div className="projects-detail-hero-content">
            <div className="projects-page-shell">
              <p className="projects-detail-eyebrow">{project.location}</p>
              <h1 className="projects-detail-title">{project.title}</h1>
              <p className="projects-detail-facts">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="projects-detail-content projects-page-shell">
          <Link href="/projects" className="projects-detail-back">
            <span aria-hidden>←</span>
            بازگشت به پروژه‌ها
          </Link>

          <h2 className="projects-detail-section-title">نمای کلی پروژه</h2>
          <div className="projects-detail-prose">
            {project.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <hr className="projects-detail-divider" />

          <h2 className="projects-detail-section-title">
            {project.experienceTitle}
          </h2>
          {project.experienceIntro ? (
            <p className="projects-detail-prose mb-6">{project.experienceIntro}</p>
          ) : null}
          <ul className="projects-detail-highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </article>
    </>
  );
}