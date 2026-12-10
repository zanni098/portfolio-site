"use client";

import { Inview } from "@/components/animation/springs/in-view";
import { VideoHero } from "@/components/ui/VideoHero";
import { films } from "@/data/films";

export function FilmsView() {
  return (
    <>
      <VideoHero videoSrc="/assets/hero/flower-arc.mp4" posterSrc="/assets/hero/flower-arc.jpg">
        <Inview from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} mode="once" config={{ tension: 120, friction: 20 }}>
          <p className="mb-4 text-sm font-medium text-foreground-muted">Films</p>
          <h1 className="text-4xl font-medium leading-display tracking-display md:text-5xl lg:text-6xl">
            One run. Six worlds. A single <span className="gradient-text">take</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-foreground-muted">
            Short films made with generative tools, starting with The Glass Run and continuing through The Boring Studio.
          </p>
        </Inview>
      </VideoHero>

      <section aria-label="Films and creative work" className="mx-auto max-w-content px-6 pb-20 md:px-10 md:pb-28">
        <ul className="grid gap-6 md:grid-cols-2">
          {films.map((film, index) => (
            <Inview
              key={film.title}
              tag="li"
              from={{ opacity: 0, y: 30 }}
              to={{ opacity: 1, y: 0 }}
              mode="once"
              delayIn={index * 100}
              config={{ tension: 100, friction: 20 }}
              className="card group flex h-full flex-col p-6"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light text-lg">🎬</span>
                <div>
                  <h2 className="text-lg font-medium tracking-tight">{film.title}</h2>
                  <span className="text-xs text-foreground-muted">{film.role}</span>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground-muted">{film.description}</p>
              <p className="mt-4 flex-1 text-xs leading-relaxed text-foreground-subtle">{film.productionNote}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                <a href={film.watchUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-brand transition-colors duration-[var(--duration-fast)] ease-entrance group-hover:text-brand-hover">
                  {film.watchLabel} →
                </a>
                {film.contraUrl && (
                  <a href={film.contraUrl} target="_blank" rel="noopener noreferrer" className="eyebrow transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-foreground">
                    Project notes
                  </a>
                )}
              </div>
            </Inview>
          ))}
        </ul>
      </section>
    </>
  );
}
