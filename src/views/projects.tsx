"use client";

import { Inview } from "@/components/animation/springs/in-view";
import { VideoHero } from "@/components/ui/VideoHero";
import { projects } from "@/data/projects";

export function ProjectsView() {
  return (
    <>
      <VideoHero videoSrc="/assets/hero/sea-storm.mp4" posterSrc="/assets/hero/sea-storm.jpg">
        <Inview from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} mode="once" config={{ tension: 120, friction: 20 }}>
          <p className="mb-4 text-sm font-medium text-foreground-muted">Projects &amp; selected work</p>
          <h1 className="text-4xl font-medium leading-display tracking-display md:text-5xl lg:text-6xl">
            Tools for agents. Products for people. Stories in <span className="gradient-text">motion</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-foreground-muted">
            Agent runtimes, open-source tools, products, automation, and generative filmmaking, built from Islamabad and shared worldwide.
          </p>
        </Inview>
      </VideoHero>

      <section aria-label="Projects and selected work" className="mx-auto max-w-content px-6 pb-20 md:px-10 md:pb-28">
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Inview
              key={project.slug}
              tag="li"
              id={project.slug}
              from={{ opacity: 0, y: 30 }}
              to={{ opacity: 1, y: 0 }}
              mode="once"
              delayIn={(index % 4) * 60}
              config={{ tension: 100, friction: 20 }}
              className="card group flex h-full flex-col p-6"
            >
              <header>
                <span className="text-xs font-medium uppercase tracking-widest text-brand">{project.category}</span>
                <h2 className="mt-1 text-xl font-medium tracking-tight">{project.title}</h2>
              </header>
              <p className="mt-3 text-sm font-medium text-foreground-secondary">{project.tagline}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground-muted">{project.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} tools and topics`}>
                {project.tech.map((item) => (
                  <li key={item} className="pill">{item}</li>
                ))}
              </ul>
              {project.links.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-brand transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-brand-hover"
                      >
                        {link.label} →
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </Inview>
          ))}
        </ul>
      </section>
    </>
  );
}
