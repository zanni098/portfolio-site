"use client";

import { useMemo, useState } from "react";
import { kinds, projects, type ProjectKind } from "@/lib/projects";
import { ProjectCard } from "./project-card";

export function WorkGallery() {
  const [kind, setKind] = useState<"All" | ProjectKind>("All");
  const visible = useMemo(
    () => (kind === "All" ? projects : projects.filter((project) => project.kind === kind)),
    [kind],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {kinds.map((item) => {
          const active = item === kind;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setKind(item)}
              className={`rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                active ? "bg-ink text-paper" : "border border-ink/15 bg-card text-ink"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
