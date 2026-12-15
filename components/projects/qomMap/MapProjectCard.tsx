import Image from "next/image";
import type { MapProject } from "../mapProjects";

export function MapProjectCard({ project }: { project: MapProject }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="qom-map-card group block w-[min(72vw,11.5rem)] overflow-hidden rounded-xl bg-surface-dark shadow-[0_24px_60px_rgba(15,20,28,0.35)] transition-transform duration-300 hover:-translate-y-1 sm:w-44"
    >
      <div className="relative aspect-[4/5] w-full">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="176px"
          className="object-cover"
        />
        <span className="absolute right-2.5 top-2.5 font-mono text-[10px] tracking-widest text-white/90">
          {project.year}
        </span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-3 pt-10">
          <p className="text-sm font-medium leading-snug text-white">
            {project.title}
          </p>
          <p className="mt-1 font-mono text-[9px] tracking-[0.14em] text-white/65 uppercase">
            {project.location}
          </p>
        </div>
      </div>
    </a>
  );
}