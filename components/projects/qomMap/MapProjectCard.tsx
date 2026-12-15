import Image from "next/image";
import Link from "next/link";
import type { MapProject } from "../mapProjects";

const cardClassName =
  "qom-map-card group block w-[min(56vw,8.75rem)] overflow-hidden rounded-lg bg-surface-dark shadow-[0_18px_44px_rgba(15,20,28,0.32)] transition-transform duration-300 hover:-translate-y-1 sm:w-[8.25rem]";

export function MapProjectCard({
  project,
  layout = "map",
}: {
  project: MapProject;
  layout?: "map" | "grid";
}) {
  const body = (
      <div className="relative aspect-[4/5] w-full">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="132px"
          className="object-cover"
        />
        <span className="absolute right-2 top-2 font-mono text-[9px] tracking-widest text-white/90">
          {project.year}
        </span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2.5 pb-2.5 pt-8">
          <p className="text-xs font-medium leading-snug text-white">
            {project.title}
          </p>
          <p className="mt-0.5 font-mono text-[8px] tracking-[0.12em] text-white/65 uppercase">
            {project.location}
          </p>
        </div>
      </div>
  );

  if (layout === "grid") {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClassName}
      >
        {body}
      </a>
    );
  }

  return (
    <Link href="/projects" prefetch={false} className={cardClassName}>
      {body}
    </Link>
  );
}