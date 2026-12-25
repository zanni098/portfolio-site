import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70dvh] flex-col justify-center pt-24">
      <h1 className="display text-5xl">This page is not here</h1>
      <p className="mt-4 text-muted">The link may be old. The work and contact pages are still up.</p>
      <Link href="/" className="pill pill-ink mt-8 w-fit">
        Back home
      </Link>
    </section>
  );
}
