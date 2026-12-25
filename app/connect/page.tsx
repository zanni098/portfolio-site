import type { Metadata } from "next";
import { ConnectForm } from "@/components/connect-form";
import { links, services, site, socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Connect",
  description: "Hire Asad Jehan Zeb, write a note, or support the work on Ko-fi.",
};

export default function ConnectPage() {
  return (
    <section className="wrap pb-16 pt-32">
      <h1 className="display text-5xl md:text-7xl">Connect</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Contra is the best place to review services and send a project message. You can also write directly, or
        support the studio on Ko-fi.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <ConnectForm />
        <div className="space-y-4">
          <a
            href={links.kofi}
            className="block rounded-[28px] bg-ink p-6 text-paper shadow-[var(--shadow)]"
          >
            <p className="text-sm text-paper/70">Support the work</p>
            <p className="display mt-2 text-3xl">Ko-fi</p>
            <p className="mt-3 text-sm text-paper/75">ko-fi.com/z_mughal</p>
          </a>
          <a href={links.contraWork} className="block rounded-[28px] bg-card p-6 shadow-[var(--shadow)]">
            <p className="text-sm text-muted">Hire for a project</p>
            <p className="display mt-2 text-3xl">Contra</p>
            <p className="mt-3 text-sm text-muted">Zucchhini</p>
          </a>
          <div className="rounded-[28px] bg-card p-6 shadow-[var(--shadow)]">
            <p className="text-sm text-muted">Direct</p>
            <a href={`mailto:${site.email}`} className="mt-2 block text-lg">
              {site.email}
            </a>
            <p className="mt-3 text-sm text-muted">
              {site.location}. {site.availability}.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="display text-4xl">Ways to work together</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-[24px] border border-ink/10 bg-card p-5">
              <h3 className="text-lg font-medium">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{service.body}</p>
              <p className="mt-4 text-sm">{service.from}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <h2 className="display text-4xl">Elsewhere</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {socials.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-2xl border border-ink/10 px-4 py-4 transition-colors hover:bg-card"
            >
              <p className="font-medium">{item.label}</p>
              <p className="mt-1 text-sm text-muted">{item.handle}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
