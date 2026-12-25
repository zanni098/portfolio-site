"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { links, nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = nav.find((item) => item.href === pathname)?.label ?? "Home";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 px-4 pt-4 md:px-6">
        <div className="mx-auto flex max-w-[1280px] items-start justify-between gap-3">
          <Link href="/" className="pointer-events-auto flex items-center gap-2 pt-1" onClick={() => setOpen(false)}>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-[11px] tracking-[0.14em] text-paper">
              AJ
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-[13px] font-medium">{site.name}</span>
              <span className="block text-[11px] text-muted">Portfolio and studio</span>
            </span>
          </Link>

          <div className="pointer-events-auto flex items-center rounded-full bg-ink p-1 text-paper shadow-[0_10px_30px_rgba(10,10,10,0.18)]">
            <button
              type="button"
              className="flex items-center gap-2 rounded-full px-3 py-2 text-sm"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <XIcon size={16} weight="light" /> : <ListIcon size={16} weight="light" />}
              Menu
            </button>
            <span className="rounded-full bg-white/10 px-3 py-2 text-sm">{current}</span>
          </div>

          <Link
            href="/connect"
            className="pointer-events-auto hidden rounded-full border border-ink/15 bg-paper/80 px-4 py-2 text-sm md:inline-flex"
          >
            Connect
          </Link>
        </div>
      </header>

      <div
        id="site-menu"
        className={`fixed inset-0 z-20 bg-paper px-6 pb-10 pt-28 transition-opacity duration-500 ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-3xl flex-col gap-2">
          {nav.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="display border-b border-ink/10 py-4 text-4xl md:text-6xl"
              style={{ transitionDelay: `${index * 40}ms` }}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap gap-3 text-sm text-muted">
          <a href={links.kofi}>Ko-fi</a>
          <a href={links.github}>GitHub</a>
          <a href={links.contra}>Contra</a>
          <a href={links.linkedin}>LinkedIn</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </>
  );
}
