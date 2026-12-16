import Image from "next/image";
import Link from "next/link";
import type { MapProject } from "../mapProjects";

const cardClassName =
  "qom-map-card group block w-[min(56vw,8.75rem)] overflow-hidden rounded-lg bg-surface-dark shadow-[0_18px_44px_rgba(15,20,28,0.32)] transition-transform duration-300 hover:-translate-y-1 sm:w-[8.25rem]";

export function MapProjectCard({ project }: { project: MapProject }) {
  const cardImage = project.image.mapCard;

  const body = (
      <div className="relative aspect-[4/5] w-full">
        <Image
          src={cardImage.src}
          alt=""
          width={cardImage.width}
          height={cardImage.height}
          sizes="132px"
          className="h-full w-full object-cover"
          decoding="async"
        />
        <span className="absolute start-2 top-2 font-mono text-[9px] tracking-wide text-white/90">
          {project.year}
        </span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2.5 pb-2.5 pt-8">
          <p className="text-xs font-medium leading-snug text-white">
            {project.title}
          </p>
          <p className="mt-0.5 font-mono text-[8px] tracking-wide text-white/65">
            {project.location}
          </p>
        </div>
      </div>
  );

  return (
    <Link href={project.href} prefetch={false} className={cardClassName}>
      {body}
    </Link>
  );
}