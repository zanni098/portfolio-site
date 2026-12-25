import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { certificates, experience, links, site, stack } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Asad Jehan Zeb, founder of Symbiothus.",
};

export default function AboutPage() {
  return (
    <section className="wrap pb-16 pt-32">
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
        <div className="overflow-hidden rounded-[28px] shadow-[var(--shadow)]">
          <Image
            src="/images/portrait-asad.jpg"
            alt="Painterly portrait of Asad Jehan Zeb in a sunlit studio"
            width={640}
            height={640}
            className="aspect-square w-full object-cover object-[center_18%]"
            priority
          />
        </div>
        <div>
          <h1 className="display text-5xl md:text-7xl">About</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            I am {site.name}, an agentic engineer and short-film creator based in {site.location}. I work on
            AI-agent tooling, LLM evaluation, and developer infrastructure, and I make generative films through
            The Boring Studio.
          </p>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            I founded Symbiothus, an umbrella for AI, developer, and consumer products. I wrote DuckTap, published
            on PyPI, and Anomalithic, an open-core agent runtime. I contribute to promptfoo, OpenClaw, and
            OpenClaude.
          </p>
        </div>
      </div>

      <div className="mt-20">
        <h2 className="display text-4xl">Experience</h2>
        <div className="mt-8 space-y-6">
          {experience.map((item) => (
            <article key={item.org} className="grid gap-3 border-t border-ink/10 pt-6 md:grid-cols-[180px_1fr]">
              <p className="text-sm text-muted">{item.years}</p>
              <div>
                <h3 className="text-xl font-medium">{item.org}</h3>
                <p className="mt-1 text-sm text-muted">{item.role}</p>
                <p className="mt-3 max-w-2xl leading-7 text-muted">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        {stack.map((group) => (
          <div key={group.title} className="rounded-[28px] bg-card p-6 shadow-[var(--shadow)]">
            <h2 className="text-lg font-medium">{group.title}</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-20">
        <h2 className="display text-4xl">Certificates</h2>
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {certificates.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${item.name} (opens in a new tab)`}
              className="group flex items-start justify-between gap-3 rounded-2xl border border-ink/10 px-4 py-4 transition-colors hover:bg-card"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {item.issuer}, {item.year}
                </p>
              </div>
              <ArrowUpRightIcon
                aria-hidden="true"
                className="mt-1 h-4 w-4 shrink-0 text-muted group-hover:text-ink"
              />
            </a>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          Full history lives on{" "}
          <a href={links.linkedin} className="text-ink underline-offset-4 hover:underline">
            LinkedIn
          </a>
          .
        </p>
      </div>
    </section>
  );
}
