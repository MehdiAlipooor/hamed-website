import Image from "next/image";
import type { ExploreAllItem, ProjectItem } from "./projectsData";

function ArrowIcon() {
  return (
    <svg
      className="explore-all-icon text-color-white"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="m11.293 17.293 1.414 1.414L19.414 12l-6.707-6.707-1.414 1.414L15.586 11H6v2h9.586z" />
    </svg>
  );
}

export function ProjectCard({
  item,
  parallaxRef,
}: {
  item: ProjectItem;
  parallaxRef?: (el: HTMLAnchorElement | null) => void;
}) {
  return (
    <a
      href={item.href}
      className="project-container w-inline-block"
      ref={parallaxRef}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="project-card-blur-container">
        <div className="project-card">
          <Image
            src={item.image}
            alt=""
            width={item.image.width}
            height={item.image.height}
            className="project-card-image"
            sizes="(max-width: 991px) 75vw, 55vw"
            priority
          />
          <div className="project-card-overlay" />
        </div>
        <div className="project-card-text-container">
          <div className="project-button is-home">
            <h3 className="project-title home text-color-white">{item.title}</h3>
          </div>
          <div className="project-details-container">
            <div className="text-eye-brow text-align-right text-color-white">
              {item.location}
            </div>
            <div className="text-eye-brow text-align-right text-color-grey">
              {item.category}
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}

export function ExploreAllCard({ item }: { item: ExploreAllItem }) {
  return (
    <div className="project-container is-all-projects-button is-home">
      <div className="project-card project-button">
        <a
          href={item.href}
          className="all-projects-button"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3 className="project-title text-color-white explore-all-button">
            {item.title}
          </h3>
          <div className="project-details-container explore-all-button">
            <ArrowIcon />
          </div>
        </a>
      </div>
    </div>
  );
}