import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Work" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="wrap pb-16 pt-32">
      <Link href="/work" className="text-sm text-muted">
        Back to work
      </Link>
      <p className="mt-6 text-sm text-muted">{project.kicker}</p>
      <h1 className="display mt-2 text-5xl md:text-7xl">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{project.summary}</p>
      <div className="mt-8 overflow-hidden rounded-[28px] shadow-[var(--shadow)]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1400}
          height={860}
          className="aspect-[16/9] w-full object-cover"
          priority
        />
      </div>
      <div className="mt-10 grid gap-10 md:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4 text-base leading-7 text-muted">
          {project.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <aside className="rounded-[28px] bg-card p-6 shadow-[var(--shadow)]">
          <p className="text-sm font-medium">Details</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-ink/10 px-3 py-1 text-xs">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-2">
            {project.links.map((item) => (
              <a key={item.href} href={item.href} className="text-sm underline-offset-4 hover:underline">
                {item.label}
              </a>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}
