import Link from "next/link";
import { links, nav, site, socials } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-24 border-t border-ink/10 pb-12 pt-16">
      <div className="wrap grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-4xl">{site.name}</p>
          <p className="mt-4 max-w-md text-muted">{site.tagline}</p>
          <p className="mt-6 text-sm text-muted">
            {site.location}. {site.availability}.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium">Pages</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium">Find me</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {socials.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-12 flex flex-col gap-3 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© 2026 {site.name}</p>
        <a href={links.kofi} className="text-ink">
          Support the work on Ko-fi
        </a>
      </div>
    </footer>
  );
}
