"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { featuredProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const scatter = [
  { x: -280, y: 40, r: -12 },
  { x: -90, y: -10, r: -4 },
  { x: 110, y: 20, r: 6 },
  { x: 290, y: -20, r: 11 },
  { x: -180, y: 150, r: 8 },
  { x: 160, y: 160, r: -7 },
];

export function HeroStage() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const collageOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0.15]);
  const collageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const cardsOpacity = useTransform(scrollYProgress, [0.2, 0.55], [0, 1]);
  const featured = featuredProjects();

  return (
    <section ref={ref} className="relative min-h-[160dvh]">
      <div className="sticky top-0 flex min-h-[100dvh] flex-col overflow-hidden pt-24">
        <span className="star left-[8%] top-[18%]" />
        <span className="star left-[18%] top-[28%] h-2 w-2" />
        <span className="star right-[12%] top-[16%] h-3 w-3" />
        <span className="star right-[22%] top-[30%]" />

        <div className="wrap relative z-10 text-center">
          <h1 className="display text-[clamp(2.8rem,8vw,5.4rem)] leading-[0.95]">{site.name}</h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted md:text-lg">
            Agentic engineer and filmmaker. I build tools for agents and make short films with AI.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/work" className="pill pill-ink">
              See the work
            </Link>
            <Link href="/connect" className="pill pill-ghost">
              Connect
            </Link>
          </div>
        </div>

        <motion.div
          className="relative mt-auto h-[46vh] w-full md:h-[52vh]"
          style={reduce ? undefined : { opacity: collageOpacity, y: collageY }}
        >
          <Image
            src="/images/hero-collage-asad.jpg"
            alt="Painterly studio collage of a maker presenting agent diagrams, flowers, stars, and a film camera"
            fill
            priority
            className="object-cover object-[center_22%]"
            sizes="100vw"
          />
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-8 hidden justify-center md:flex"
          style={reduce ? { opacity: 0 } : { opacity: cardsOpacity }}
        >
          <div className="relative h-[280px] w-full max-w-5xl">
            {featured.map((project, index) => {
              const pose = scatter[index] ?? scatter[0];
              return (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="pointer-events-auto absolute left-1/2 top-1/2 w-[210px] overflow-hidden rounded-2xl bg-card shadow-[var(--shadow)]"
                  style={{
                    transform: `translate(calc(-50% + ${pose.x}px), calc(-50% + ${pose.y}px)) rotate(${pose.r}deg)`,
                  }}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={420}
                    height={260}
                    className="h-[128px] w-full object-cover"
                  />
                  <div className="px-3 py-2 text-left">
                    <p className="text-sm font-medium">{project.title}</p>
                    <p className="text-xs text-muted">{project.kicker}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
