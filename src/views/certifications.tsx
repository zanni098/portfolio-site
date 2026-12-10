"use client";

import { Inview } from "@/components/animation/springs/in-view";
import { VideoHero } from "@/components/ui/VideoHero";
import { certifications } from "@/data/certifications";
import { siteConfig } from "@/lib/site";

export function CertificationsView() {
  return (
    <>
      <VideoHero videoSrc="/assets/hero/hills.mp4" posterSrc="/assets/hero/hills.jpg">
        <Inview from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} mode="once" config={{ tension: 120, friction: 20 }}>
          <p className="mb-4 text-sm font-medium text-foreground-muted">Certifications</p>
          <h1 className="text-4xl font-medium leading-display tracking-display md:text-5xl lg:text-6xl">
            Learning, put to <span className="gradient-text">work</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-foreground-muted">
            24 Anthropic certificates and 1 OpenAI Academy certificate, with the complete credential list on LinkedIn.
          </p>
          <div className="mt-8">
            <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn-primary">
              View LinkedIn profile
            </a>
          </div>
        </Inview>
      </VideoHero>

      <section aria-label="Certificates and courses" className="mx-auto max-w-content px-6 pb-20 md:px-10 md:pb-28">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <Inview
              key={`${cert.issuer}-${cert.title}`}
              tag="li"
              from={{ opacity: 0, y: 24 }}
              to={{ opacity: 1, y: 0 }}
              mode="once"
              delayIn={(index % 6) * 45}
              config={{ tension: 100, friction: 20 }}
              className="card p-6"
            >
              <span className="text-xs font-medium uppercase tracking-widest text-brand">{cert.issuer}</span>
              <h2 className="mt-2 text-base font-medium tracking-tight">{cert.title}</h2>
            </Inview>
          ))}
        </ul>
      </section>
    </>
  );
}
