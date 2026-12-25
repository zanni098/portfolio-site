import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Studio",
  description: "The Boring Studio and generative films by Asad Jehan Zeb.",
};

export default function StudioPage() {
  return (
    <section className="wrap pb-16 pt-32">
      <h1 className="display text-5xl md:text-7xl">Studio</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        The Boring Studio is where I make experimental generative films and test new AI video tools.
      </p>

      <article className="mt-12 overflow-hidden rounded-[32px] bg-card shadow-[var(--shadow)]">
        <Image
          src="/images/film-glass-run.jpg"
          alt="A runner approaching a glass door in The Glass Run"
          width={1400}
          height={860}
          className="aspect-[16/9] w-full object-cover"
          priority
        />
        <div className="grid gap-8 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-10">
          <div>
            <p className="text-sm text-muted">Creator and director</p>
            <h2 className="display mt-2 text-4xl">The Glass Run</h2>
            <p className="mt-4 leading-7 text-muted">
              A runner sprints through six impossible worlds without opening a door. Each pane hints at the world
              beyond it. The last room reveals the whole run as a drawing.
            </p>
            <p className="mt-4 leading-7 text-muted">
              A 30-second continuous take made in CapCut Video Studio with Seedance 2.5, using 13 reference plates
              and a beat-ordered prompt.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a href={links.glassRun} className="pill pill-ink w-fit">
              Watch the film
            </a>
            <Link href="/work/the-glass-run" className="pill pill-ghost w-fit">
              Project notes
            </Link>
          </div>
        </div>
      </article>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-[28px] shadow-[var(--shadow)]">
          <Image
            src="/images/studio-still.jpg"
            alt="A small studio monitor showing six film worlds"
            width={960}
            height={640}
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
        <div className="rounded-[28px] bg-card p-8 shadow-[var(--shadow)]">
          <h2 className="display text-3xl">The Boring Studio</h2>
          <p className="mt-4 leading-7 text-muted">
            A YouTube channel for cinematic short films and experiments with generative video. New work lands there
            first.
          </p>
          <a href={links.youtube} className="pill pill-ink mt-6 w-fit">
            Visit the channel
          </a>
        </div>
      </div>
    </section>
  );
}
