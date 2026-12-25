import type { Metadata } from "next";
import { WorkGallery } from "@/components/work-gallery";

export const metadata: Metadata = {
  title: "Work",
  description: "Agent tools, products, client sites, payments, and films by Asad Jehan Zeb.",
};

export default function WorkPage() {
  return (
    <section className="wrap pb-16 pt-32">
      <h1 className="display text-5xl md:text-7xl">Work</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Tools for agents, products for people, client sites, and stories in motion. Filter the gallery, then open a piece.
      </p>
      <div className="mt-10">
        <WorkGallery />
      </div>
    </section>
  );
}
