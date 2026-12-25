import Image from "next/image";
import Link from "next/link";
import { HeroStage } from "@/components/hero-stage";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects } from "@/lib/projects";
import { links, site } from "@/lib/site";

export default function HomePage() {
  const featured = featuredProjects();

  return (
    <>
      <HeroStage />

      <section className="wrap py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="display text-4xl md:text-6xl">Selected work</h2>
            <p className="mt-4 max-w-xl text-muted">
              Agent runtimes, a public gallery, and a one-take AI film. Each piece starts with a clear problem.
            </p>
          </div>
          <Link href="/work" className="pill pill-ghost w-fit">
            Open the gallery
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {featured.slice(0, 4).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <h2 className="display text-4xl md:text-5xl">How the work gets made</h2>
          <p className="mt-5 max-w-xl text-muted">
            I scope the job, build the system, and ship something people can run or watch. Most of it stays public.
          </p>
          <ol className="mt-8 space-y-5">
            {[
              ["Clarify the job", "Name the user, the constraint, and what done looks like."],
              ["Build in the open", "Runtimes, CLIs, and products go to GitHub as they take shape."],
              ["Keep a human check", "Evaluation, citations, and frame-by-frame review before a thing is called finished."],
            ].map(([title, body]) => (
              <li key={title} className="border-t border-ink/10 pt-4">
                <p className="font-medium">{title}</p>
                <p className="mt-1 text-sm text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="overflow-hidden rounded-[28px] shadow-[var(--shadow)]">
          <Image
            src="/images/portrait-asad.jpg"
            alt="Painterly portrait of Asad Jehan Zeb in a sunlit studio"
            width={900}
            height={1200}
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="wrap py-16">
        <div className="rounded-[32px] bg-ink px-6 py-12 text-paper md:px-12">
          <h2 className="display text-4xl md:text-5xl">Come say hello</h2>
          <p className="mt-4 max-w-xl text-paper/75">
            Hire me on Contra, write to {site.email}, or support the studio on Ko-fi.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/connect" className="pill bg-paper text-ink">
              Connect
            </Link>
            <a href={links.kofi} className="pill border border-paper/30 text-paper">
              Ko-fi
            </a>
            <a href={links.contraWork} className="pill border border-paper/30 text-paper">
              Contra
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
