"use client";

import { useRef } from "react";
import { ExploreAllCard, ProjectCard } from "./ProjectCard";
import { ProjectsIntro } from "./ProjectsIntro";
import { GALLERY_ITEMS } from "./projectsData";
import { useProjectCardParallax } from "./useProjectCardParallax";
import { useProjectsHorizontalScroll } from "./useProjectsHorizontalScroll";

export function GroundedProjectsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useProjectsHorizontalScroll(trackRef, stickyRef, horizontalRef, listRef);
  useProjectCardParallax(listRef);

  return (
    <section
      id="projects"
      className="grounded-projects w-full"
      aria-label="Featured projects"
    >
      <ProjectsIntro />
      <div ref={trackRef} className="project-section-track">
        <div ref={stickyRef} className="projects-sticky-container">
          <div className="projects-frame">
            <div ref={horizontalRef} className="horizontal-section">
              <div className="padding-global">
                <div className="padding-section-large">
                  <div ref={listRef} className="project-list-component">
                    {GALLERY_ITEMS.map((item) =>
                      item.kind === "project" ? (
                        <ProjectCard key={item.href} item={item} />
                      ) : (
                        <ExploreAllCard key="explore-all" item={item} />
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}