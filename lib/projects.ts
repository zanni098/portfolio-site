import { links } from "./site";

export type ProjectKind = "Agents" | "Products" | "Films" | "Payments";

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  body: string[];
  kind: ProjectKind;
  tags: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "ducktap",
    title: "DuckTap",
    kicker: "Agent tooling",
    summary: "Tape any API to your agent in one command.",
    body: [
      "DuckTap is a CLI factory for AI agents. It turns OpenAPI specs, HAR files, or websites into Python CLIs, MCP servers, and skills.",
      "The project is published on PyPI. A companion catalog, ducktap-library, holds community recipes: drop YAML, get a CLI, an MCP server, and a skill.",
    ],
    kind: "Agents",
    tags: ["Python", "MCP", "CLI", "OpenAPI", "PyPI"],
    image: "/images/ducktap-still.jpg",
    imageAlt: "Still life of a CLI printout, a rubber duck, and paper tools on cream paper",
    featured: true,
    links: [
      { label: "GitHub", href: links.duckTap },
      { label: "Live site", href: links.duckTapSite },
      { label: "PyPI", href: links.pypi },
    ],
  },
  {
    slug: "anomalithic",
    title: "Anomalithic",
    kicker: "AI agents",
    summary: "A model-agnostic runtime for real agent work.",
    body: [
      "Anomalithic is an open-core agent runtime with MCP, skills, hooks, multi-agent orchestration, and cross-session memory.",
      "It is built so agents can keep working after a session ends, with tools and memory that stay attached to the job.",
    ],
    kind: "Agents",
    tags: ["TypeScript", "Agents", "MCP", "Runtime", "Multi-agent"],
    image: "/images/anomalithic-still.jpg",
    imageAlt: "Painterly diagram of floating glass panels and memory orbs",
    featured: true,
    links: [{ label: "GitHub", href: "https://github.com/zanni098/Anomalithic" }],
  },
  {
    slug: "birdeye",
    title: "BirdEye",
    kicker: "Developer tooling",
    summary: "One hub for every local agent harness.",
    body: [
      "BirdEye is local-first mission control, collective memory, and an MCP gateway for AI agent harnesses.",
      "It is free and MIT licensed, with no cloud dependency and no telemetry.",
    ],
    kind: "Agents",
    tags: ["TypeScript", "Dashboard", "MCP", "CLI", "Local-first"],
    image: "/images/birdeye-still.jpg",
    imageAlt: "Mission control desk with small monitors and a paper notebook",
    featured: true,
    links: [{ label: "GitHub", href: "https://github.com/zanni098/BirdEye" }],
  },
  {
    slug: "brainiac",
    title: "Brainiac",
    kicker: "Research agents",
    summary: "Deep research with sources you can follow.",
    body: [
      "Brainiac is a research agent with custom LLM API support. It runs deep research and returns cited sources.",
    ],
    kind: "Agents",
    tags: ["JavaScript", "Research agents", "Citations"],
    image: "/images/brainiac-still.jpg",
    imageAlt: "Research desk with books, citation cards, and a lamp",
    links: [{ label: "GitHub", href: "https://github.com/zanni098/brainiac" }],
  },
  {
    slug: "museum-of-ordinary-objects",
    title: "The Museum of Ordinary Objects",
    kicker: "Product design and build",
    summary: "A public gallery for the things people keep.",
    body: [
      "A community gallery where people contribute an everyday object, a photo, and its story. Five wings organize the collection: Kitchen, Childhood, Tools, Paper, and Worn Out.",
      "Each contributor can manage their own page. The product was built in Bubble with authentication, per-user data scoping, and wing filters.",
    ],
    kind: "Products",
    tags: ["Bubble", "Authentication", "Collections"],
    image: "/images/museum-gallery.jpg",
    imageAlt: "Quiet gallery with vitrines holding ordinary household objects",
    featured: true,
    links: [
      { label: "Contra project", href: links.museum },
      { label: "Walkthrough", href: links.museumLoom },
    ],
  },
  {
    slug: "the-glass-run",
    title: "The Glass Run",
    kicker: "Generative film",
    summary: "Six impossible worlds. One continuous take.",
    body: [
      "A 30-second AI film follows one runner through desert ruin, dragon-mountain, jungle temple, torchlit hall, neon megacity, and orbit.",
      "Each glass door carries a faint preview of the world behind it. The last room reveals the whole journey as a drawing. Made in CapCut Video Studio with Seedance 2.5, 13 reference plates, and a beat-ordered prompt.",
    ],
    kind: "Films",
    tags: ["Seedance 2.5", "CapCut", "One-take film"],
    image: "/images/film-glass-run.jpg",
    imageAlt: "A runner approaching a glass door that previews a neon city",
    featured: true,
    links: [
      { label: "Watch the film", href: links.glassRun },
      { label: "Contra notes", href: "https://contra.com/p/OXqPE3bB-the-glass-run-multi-plate-beat-ordered-ai-short-film" },
    ],
  },
  {
    slug: "triagekit",
    title: "TriageKit",
    kicker: "Developer tooling",
    summary: "Better issue intake for open-source maintainers.",
    body: [
      "TriageKit generates GitHub issue templates for bug reports, feature requests, and support requests, so maintainers collect useful reports from the first message.",
    ],
    kind: "Products",
    tags: ["TypeScript", "GitHub API", "Developer tools"],
    image: "/images/triagekit-still.jpg",
    imageAlt: "Stacked paper issue cards and a fountain pen",
    links: [{ label: "GitHub", href: "https://github.com/zanni098/triagekit" }],
  },
  {
    slug: "nutrisnap",
    title: "NutriSnap",
    kicker: "Consumer",
    summary: "Snap a meal. Understand what is in it.",
    body: [
      "NutriSnap estimates calories, macros, and a full nutritional breakdown from a meal photo, using Gemini vision.",
    ],
    kind: "Products",
    tags: ["AI vision", "Gemini", "Nutrition"],
    image: "/images/nutrisnap-still.jpg",
    imageAlt: "A plate of food photographed from above on a cream tablecloth",
    links: [
      { label: "GitHub", href: "https://github.com/zanni098/nutrisnap" },
      { label: "Live site", href: links.nutrisnap },
    ],
  },
  {
    slug: "hemdal",
    title: "Hemdal",
    kicker: "Security",
    summary: "A safer home for secrets and environment variables.",
    body: [
      "Hemdal is a cross-platform secrets and variable manager built in Rust, with peer-to-peer sync.",
    ],
    kind: "Products",
    tags: ["Rust", "Security", "Desktop", "P2P"],
    image: "/images/hemdal-still.jpg",
    imageAlt: "A sealed brass lockbox and paper keys on cream linen",
    links: [{ label: "GitHub", href: "https://github.com/zanni098/hemdal" }],
  },
  {
    slug: "onramp",
    title: "Onramp",
    kicker: "Fintech",
    summary: "Non-custodial stablecoin payments.",
    body: [
      "Onramp accepts USDC and USDT on Solana and Polygon, with settlement directly to the merchant wallet.",
    ],
    kind: "Payments",
    tags: ["Web3", "Stablecoins", "Solana", "Polygon"],
    image: "/images/payments-still.jpg",
    imageAlt: "Envelopes, a small globe, and a wax seal on a wooden desk",
    links: [
      { label: "GitHub", href: "https://github.com/zanni098/onramp" },
      { label: "Live site", href: links.onramp },
    ],
  },
  {
    slug: "markuce",
    title: "Markuce",
    kicker: "Fintech",
    summary: "Payments for businesses that need more options.",
    body: [
      "Markuce is a payment platform for businesses operating in regions and scenarios underserved by traditional processors.",
    ],
    kind: "Payments",
    tags: ["Fintech", "Payments", "API"],
    image: "/images/markuce-still.jpg",
    imageAlt: "A brass payment terminal, paper receipts, and mixed coins on a walnut counter",
    links: [{ label: "GitHub", href: "https://github.com/zanni098/markuce" }],
  },
  {
    slug: "mjord",
    title: "Mjord",
    kicker: "AI agents",
    summary: "Agentic AI for people who do not live in a terminal.",
    body: [
      "Mjord is an orchestration platform that lets non-technical users run AI agents without a command line.",
    ],
    kind: "Agents",
    tags: ["AI agents", "Orchestration", "No-code"],
    image: "/images/mjord-still.jpg",
    imageAlt: "A painted wooden tray of clay figures, paper cards, and colored tokens",
    links: [{ label: "Contra", href: links.contra }],
  },
  {
    slug: "sehat-safar",
    title: "SehatSafar",
    kicker: "Medical travel",
    summary: "Surgery in Pakistan, arranged end to end.",
    body: [
      "SehatSafar places patients from the UK, the US, Canada, and Australia in private hospitals in Karachi, Lahore, and Islamabad. The site covers procedures, partner hospitals, stay logistics, and a written quote before anyone commits.",
      "The product is a public Base44 site with procedure pricing, city notes, and a records intake for a named case manager.",
    ],
    kind: "Products",
    tags: ["Base44", "Healthcare", "Travel", "Web"],
    image: "/images/sehat-safar-still.jpg",
    imageAlt: "A worn suitcase, a teal paper map, a blank travel card, and a brass compass",
    links: [{ label: "Live site", href: links.sehatSafar }],
  },
  {
    slug: "pure-clinic-aura",
    title: "Pure Clinic Aura",
    kicker: "Clinic site",
    summary: "A quiet clinic site for consultation and treatment paths.",
    body: [
      "Pure Clinic Aura is a Base44 clinic site for Natural Clinic. It presents hair restoration, dentistry, face, body, breast, and bariatric paths, with a short intake for people ready to begin.",
      "The pages stay calm and specific: disciplines, clinic space, patient notes, and a clear next step.",
    ],
    kind: "Products",
    tags: ["Base44", "Clinic", "Intake", "Web"],
    image: "/images/clinic-aura-still.jpg",
    imageAlt: "A sage clinic pavilion with a marble console, a white orchid, and folded linen",
    links: [{ label: "Live site", href: links.clinicAura }],
  },
  {
    slug: "y2k-films",
    title: "Y2K Films",
    kicker: "Cinematography",
    summary: "A Dubai reel for a DP and colorist.",
    body: [
      "Y2K Films is the portfolio site for Yousaf Khan Yaldram, a director of photography and colorist in Dubai. The work runs from first light on set to the final grade.",
      "The site holds a cinematic slate, log-to-grade frames, on-set stills, and a direct contact path for worldwide bookings.",
    ],
    kind: "Films",
    tags: ["Base44", "Portfolio", "Color grade", "Film"],
    image: "/images/y2k-films-still.jpg",
    imageAlt: "A vintage film camera, a strip of 35mm film, and a color wheel against a dusk skyline",
    links: [{ label: "Live site", href: links.y2kFilms }],
  },
  {
    slug: "tuptim-thai-tastes",
    title: "Tuptim Thai Tastes",
    kicker: "Restaurant",
    summary: "Northern Thai cooking, plated for Billings.",
    body: [
      "Tuptim Thai Tastes is the site for Tup Tim Thai, a downtown Billings kitchen and food trailer. It shows signature plates, guest notes, the downtown address, and a path to order.",
      "The brand is built around wok fire, Northern Thai flavor, and a kitchen that also follows Montana festivals and breweries.",
    ],
    kind: "Products",
    tags: ["Base44", "Restaurant", "Menu", "Web"],
    image: "/images/tuptim-still.jpg",
    imageAlt: "A painted wok over flame beside noodles, Thai basil, lime, chili, and peanuts",
    links: [{ label: "Live site", href: links.tuptim }],
  },
];

export const kinds: Array<"All" | ProjectKind> = ["All", "Agents", "Products", "Films", "Payments"];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function featuredProjects() {
  return projects.filter((project) => project.featured);
}
