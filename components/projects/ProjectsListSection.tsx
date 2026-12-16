import Image from "next/image";
import Link from "next/link";
import {
  PROJECTS_CATALOG,
  projectHref,
} from "./projectsCatalog";
import {
  PROJECTS_INTRO_EYEBROW,
  PROJECTS_INTRO_HEADING,
} from "./projectsData";

export function ProjectsListSection() {
  return (
    <>
      <section className="projects-index-hero" aria-labelledby="projects-page-heading">
        <div className="projects-page-shell">
          <div className="projects-index-intro">
            <p className="text-xs font-medium tracking-wide text-ink-muted">
              {PROJECTS_INTRO_EYEBROW}
            </p>
            <h1
              id="projects-page-heading"
              className="font-display mt-4 text-2xl font-semibold leading-snug tracking-tight text-ink md:text-4xl md:leading-[1.35]"
            >
              {PROJECTS_INTRO_HEADING}
            </h1>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28" aria-label="فهرست پروژه‌ها">
        <div className="projects-page-shell w-full">
          <ul className="projects-index-list">
          {PROJECTS_CATALOG.map((project) => (
            <li key={project.slug} className="w-full min-w-0">
              <Link
                href={projectHref(project.slug)}
                className="projects-index-card group"
              >
                <div className="projects-index-media">
                  <Image
                    src={project.image.src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 90vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    priority={project.slug === PROJECTS_CATALOG[0].slug}
                  />
                </div>
                <div className="projects-index-card-body">
                  <div>
                    <p className="projects-index-location">{project.location}</p>
                    <h2 className="projects-index-title">{project.title}</h2>
                  </div>
                  <div className="projects-index-meta-end">
                    <span>{project.category}</span>
                    <span className="mx-2 opacity-40" aria-hidden>
                      ·
                    </span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
          </ul>
        </div>
      </section>
    </>
  );
}