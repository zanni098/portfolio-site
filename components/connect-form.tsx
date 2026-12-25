"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function ConnectForm() {
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Hello from ${name || "your site"}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\n${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("ready");
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[28px] bg-card p-6 shadow-[var(--shadow)] md:p-8">
      <div className="grid gap-5">
        <label className="grid gap-2 text-sm">
          Name
          <input
            name="name"
            required
            className="rounded-2xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-ink/40"
          />
        </label>
        <label className="grid gap-2 text-sm">
          Email
          <input
            name="email"
            type="email"
            required
            className="rounded-2xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-ink/40"
          />
        </label>
        <label className="grid gap-2 text-sm">
          Message
          <textarea
            name="message"
            required
            rows={5}
            className="resize-y rounded-2xl border border-ink/10 bg-paper px-4 py-3 outline-none focus:border-ink/40"
          />
        </label>
        <button type="submit" className="pill pill-ink w-fit">
          Send a note
        </button>
        {status === "ready" ? (
          <p className="text-sm text-muted">Your mail app should open with the note ready to send.</p>
        ) : null}
      </div>
    </form>
  );
}
