import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block rounded-[28px] bg-card p-3 shadow-[var(--shadow)] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1"
    >
      <div className="relative overflow-hidden rounded-[22px]">
        <span className="absolute left-3 top-3 z-10 rounded-full bg-blue px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-white">
          {project.kind}
        </span>
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={960}
          height={640}
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="px-2 pb-2 pt-4">
        <h3 className="text-lg font-medium">{project.title}</h3>
        <p className="mt-1 text-sm text-muted">{project.summary}</p>
      </div>
    </Link>
  );
}
