"use client";

import { Inview } from "@/components/animation/springs/in-view";
import { VideoHero } from "@/components/ui/VideoHero";
import { majorContributions } from "@/data/open-source";
import { projects } from "@/data/projects";

const ownProjects = projects.filter((project) => project.openSource);

export function OpenSourceView() {
  return (
    <>
      <VideoHero videoSrc="/assets/hero/hills.mp4" posterSrc="/assets/hero/hills.jpg">
        <Inview from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} mode="once" config={{ tension: 120, friction: 20 }}>
          <p className="mb-4 text-sm font-medium text-foreground-muted">Open source</p>
          <h1 className="text-4xl font-medium leading-display tracking-display md:text-5xl lg:text-6xl">
            Building in the open, alongside projects with <span className="gradient-text">450K+ stars</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-foreground-muted">
            Contributions to OpenClaw, promptfoo, and OpenClaude, alongside developer tools and agent systems of my own.
          </p>
        </Inview>
      </VideoHero>

      <section aria-labelledby="contributions-title" className="mx-auto max-w-content px-6 pb-16 md:px-10 md:pb-20">
        <h2 id="contributions-title" className="text-2xl font-medium tracking-heading">Major contributions</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {majorContributions.map((item, index) => (
            <Inview key={item.name} tag="li" from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} mode="once" delayIn={index * 100} config={{ tension: 100, friction: 20 }}>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="card group flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="pill">{item.role}</span>
                  <span className="text-sm font-medium tracking-tight text-brand">{item.stars} ★</span>
                </div>
                <h3 className="mt-4 text-lg font-medium tracking-tight">{item.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground-muted">{item.description}</p>
                <span className="mt-4 text-sm font-medium text-brand transition-colors group-hover:text-brand-hover">View project →</span>
              </a>
            </Inview>
          ))}
        </ul>
      </section>

      <section aria-labelledby="own-projects-title" className="shadow-border">
        <div className="mx-auto max-w-content px-6 py-16 md:px-10 md:py-20">
          <h2 id="own-projects-title" className="text-2xl font-medium tracking-heading">Open-source projects</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {ownProjects.map((project, index) => (
              <Inview key={project.slug} tag="li" from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} mode="once" delayIn={(index % 4) * 80} config={{ tension: 100, friction: 20 }}>
                <a href={project.links[0]?.href} target="_blank" rel="noopener noreferrer" className="card group flex h-full flex-col p-6">
                  <span className="text-xs font-medium uppercase tracking-widest text-brand">{project.category}</span>
                  <h3 className="mt-3 text-lg font-medium tracking-tight">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground-muted">{project.description}</p>
                  <span className="mt-4 text-sm font-medium text-brand transition-colors group-hover:text-brand-hover">View on GitHub →</span>
                </a>
              </Inview>
            ))}
          </ul>
          <p className="mt-10 text-sm text-foreground-muted">
            Browse all <a href="https://github.com/zanni098?tab=repositories" target="_blank" rel="noopener noreferrer" className="font-medium text-brand hover:text-brand-hover">47 public repositories on GitHub</a>.
          </p>
        </div>
      </section>
    </>
  );
}
