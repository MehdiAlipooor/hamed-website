import {
  PROJECTS_INTRO_EYEBROW,
  PROJECTS_INTRO_HEADING,
} from "./projectsData";
import { MAP_PROJECTS } from "./mapProjects";
import { MapProjectCard } from "./qomMap/MapProjectCard";

export function ProjectsPageContent() {
  return (
    <>
      <section
        className="px-[5vw] pt-16 pb-10 md:pt-20 md:pb-14"
        aria-labelledby="projects-page-heading"
      >
        <p className="text-eye-brow text-xs font-medium tracking-wide text-ink-muted">
          {PROJECTS_INTRO_EYEBROW}
        </p>
        <h1
          id="projects-page-heading"
          className="mt-4 max-w-2xl text-2xl leading-snug font-medium tracking-tight text-ink md:text-3xl"
        >
          {PROJECTS_INTRO_HEADING}
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted">
          پروژه‌های ما در قم — جزئیات هر کار را در ادامه ببینید. داده نقشه ©
          مشارکت‌کنندگان OpenStreetMap
        </p>
      </section>

      <section className="px-[5vw] pb-20">
        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 md:gap-8">
          {MAP_PROJECTS.map((project, index) => (
            <li
              key={`${project.href}-${index}`}
              className="flex justify-center"
            >
              <MapProjectCard project={project} layout="grid" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}