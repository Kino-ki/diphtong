"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../language/LangContext";

type ProjectGroupKey = "agency" | "solo";

export default function ProjectQuickNav() {
  const { dictionary } = useLanguage();
  const [expandedGroup, setExpandedGroup] = useState<ProjectGroupKey | null>(
    null,
  );
  const navigationRef = useRef<HTMLDivElement>(null);
  const { projectsPage } = dictionary;
  const labels = projectsPage.quickNavigation;

  const groups = [
    {
      key: "agency" as const,
      label: labels.withPleinLaTete,
      projects: [
        { id: "plt", label: projectsPage.PltProject.h1 },
        { id: "ccl", label: "Chambre de Commerce de Lotbinière" },
      ],
    },
    {
      key: "solo" as const,
      label: labels.solo,
      projects: [
        { id: "analogizing", label: projectsPage.AnalogProject.h1 },
        { id: "beances", label: projectsPage.beancesProject.h1 },
        { id: "esther_portfolio", label: projectsPage.estherProject.h1 },
      ],
    },
  ];

  const toggleGroup = (key: ProjectGroupKey) => {
    setExpandedGroup((current) => (current === key ? null : key));
  };

  useEffect(() => {
    if (!expandedGroup) return;

    const handleOutsidePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navigationRef.current?.contains(event.target)
      ) {
        setExpandedGroup(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
    };
  }, [expandedGroup]);

  return (
    <div ref={navigationRef} className="font-menlor">
      <aside
        aria-label={labels.title}
        className="fixed bottom-4 left-1/2 z-30 w-[min(92vw,24rem)] -translate-x-1/2 md:bottom-auto md:left-0 md:top-1/2 md:w-8 md:translate-x-0 md:-translate-y-1/2 md:mix-blend-difference border py-2 bg-diphblack"
      >
        <div className="flex items-stretch gap-1 text-wlite md:flex-col md:gap-2">
          {groups.map((group) => {
            const isExpanded = expandedGroup === group.key;
            const mobileMenuAlignment =
              group.key === "agency" ? "left-0" : "right-0";

            return (
              <div
                key={group.key}
                className="relative min-w-0 flex-1 md:h-36 md:w-8 md:flex-none"
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`project-quick-links-${group.key}-mobile project-quick-links-${group.key}-desktop`}
                  onClick={() => toggleGroup(group.key)}
                  className="flex h-full w-full items-center justify-center gap-2 bg-diphblack/35 px-2 py-2 text-center font-menlor text-[10px] uppercase tracking-[0.12em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-wlite md:absolute md:left-1/2 md:top-1/2 md:h-8 md:w-36 md:-translate-x-1/2 md:-translate-y-1/2 md:-rotate-90 md:justify-between md:rounded-none md:bg-transparent md:px-2 md:text-[9px] md:tracking-[0.14em]"
                >
                  <span className="whitespace-nowrap">{group.label}</span>
                  <span aria-hidden="true" className="text-sm leading-none">
                    {isExpanded ? "−" : "+"}
                  </span>
                </button>

                <ul
                  id={`project-quick-links-${group.key}-mobile`}
                  aria-hidden={!isExpanded}
                  className={`${isExpanded ? "absolute" : "hidden"} ${mobileMenuAlignment} bottom-full z-10 mb-2 w-56 max-w-[min(88vw,20rem)] border border-wlite/20 bg-diphblack/95 p-2 text-left shadow-xl backdrop-blur-md md:hidden`}
                >
                  {group.projects.map((project) => (
                    <li key={project.id}>
                      <a
                        href={`#${project.id}`}
                        onClick={() => setExpandedGroup(null)}
                        tabIndex={isExpanded ? 0 : -1}
                        className="block px-3 py-2 text-xs text-graytext transition-colors hover:bg-wlite/10 hover:text-wlite focus-visible:outline focus-visible:outline-2 focus-visible:outline-wlite"
                      >
                        {project.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </aside>

      {groups.map((group) => {
        const isExpanded = expandedGroup === group.key;
        const top =
          group.key === "agency"
            ? "calc(50% - 4.75rem)"
            : "calc(50% + 4.75rem)";

        return (
          <ul
            key={group.key}
            id={`project-quick-links-${group.key}-desktop`}
            aria-hidden={!isExpanded}
            className={`fixed left-10 z-[60] hidden w-52 -translate-y-1/2 border border-wlite/20 mix-blend-difference bg-diphblack/ p-2 text-left shadow-xl backdrop-blur-md ${isExpanded ? "md:block" : ""}`}
            style={{ top }}
          >
            {group.projects.map((project) => (
              <li key={project.id}>
                <a
                  href={`#${project.id}`}
                  onClick={() => setExpandedGroup(null)}
                  tabIndex={isExpanded ? 0 : -1}
                  className="block  px-3 py-2 text-xs text-wlite transition-colors hover:bg-wlite/10 hover:text-wlite focus-visible:outline focus-visible:outline-2 focus-visible:outline-wlite"
                >
                  {project.label}
                </a>
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}
