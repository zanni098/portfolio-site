"use client";

import { Inview } from "@/components/animation/springs/in-view";
import { VideoHero } from "@/components/ui/VideoHero";
import { contraWork } from "@/data/portfolio";
import { siteConfig } from "@/lib/site";

const socialLinks = [
  { name: "Contra", url: siteConfig.social.contra, handle: "Projects & messages" },
  { name: "LinkedIn", url: siteConfig.social.linkedin, handle: "Asad Jehan Zeb" },
  { name: "GitHub", url: siteConfig.social.github, handle: "zanni098" },
  { name: "YouTube", url: siteConfig.social.youtube, handle: "The Boring Studio" },
] as const;

export function ContactView() {
  return (
    <>
      <VideoHero videoSrc="/assets/hero/hills.mp4" posterSrc="/assets/hero/hills.jpg">
        <Inview from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }} mode="once" config={{ tension: 120, friction: 20 }}>
          <p className="mb-4 text-sm font-medium text-foreground-muted">Contact</p>
          <h1 className="text-4xl font-medium leading-display tracking-display md:text-5xl lg:text-6xl">
            Let’s make something <span className="gradient-text">useful</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-foreground-muted">
            Open to AI engineering, agent development, product work, workflow automation, and creative technology projects.
          </p>
        </Inview>
      </VideoHero>

      <section aria-labelledby="contact-title" className="mx-auto max-w-content px-6 pb-20 md:px-10 md:pb-28">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-10">
            <Inview from={{ opacity: 0, y: 20 }} to={{ opacity: 1, y: 0 }} mode="once">
              <div className="card p-8">
                <h2 id="contact-title" className="text-2xl font-medium tracking-heading">Tell me what you’re building</h2>
                <p className="mt-4 leading-relaxed text-foreground-muted">
                  Contra is the best place to review my services and send a project message. I work with creators, coaches, and teams on AI engineering and automation that ships.
                </p>
                <a href={siteConfig.social.contra} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
                  Message me on Contra
                </a>
              </div>
            </Inview>

            <Inview from={{ opacity: 0, y: 20 }} to={{ opacity: 1, y: 0 }} mode="once" delayIn={100}>
              <div>
                <h2 className="text-sm font-medium uppercase tracking-widest text-foreground-muted">Recent Contra work</h2>
                <ul className="mt-4 space-y-3">
                  {contraWork.map((item) => (
                    <li key={item.title}>
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="card group block p-5 transition-shadow hover:shadow-elevated">
                        <span className="font-medium tracking-tight text-foreground">{item.title}</span>
                        <span className="mt-2 block text-sm leading-relaxed text-foreground-muted">{item.description}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Inview>
          </div>

          <Inview from={{ opacity: 0, y: 20 }} to={{ opacity: 1, y: 0 }} mode="once" delayIn={150}>
            <div className="space-y-8">
              <div>
                <h2 className="text-sm font-medium uppercase tracking-widest text-foreground-muted">Location</h2>
                <p className="mt-2 text-foreground">{siteConfig.location}</p>
              </div>
              <div>
                <h2 className="text-sm font-medium uppercase tracking-widest text-foreground-muted">Availability</h2>
                <p className="mt-2 text-foreground">{siteConfig.available ? "Available for freelance and collaboration" : "Currently unavailable"}</p>
              </div>
              <div>
                <h2 className="text-sm font-medium uppercase tracking-widest text-foreground-muted">Connect</h2>
                <ul className="mt-4 space-y-3">
                  {socialLinks.map((link) => (
                    <li key={link.name}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="card group flex items-center justify-between p-4 transition-shadow hover:shadow-elevated">
                        <span className="text-sm font-medium tracking-tight">{link.name}</span>
                        <span className="text-xs text-foreground-muted transition-colors group-hover:text-foreground">{link.handle} →</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Inview>
        </div>
      </section>
    </>
  );
}
