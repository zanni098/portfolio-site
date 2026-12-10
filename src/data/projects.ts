export interface ProjectLink {
  label: string;
  href: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tech: readonly string[];
  category: string;
  featured: boolean;
  openSource: boolean;
  links: readonly ProjectLink[];
}

export const projects: readonly PortfolioProject[] = [
  {
    slug: "ducktap",
    title: "DuckTap",
    tagline: "Tape any API to your agent in one command.",
    description:
      "A CLI factory for AI agents that turns OpenAPI specs, HAR files, or websites into Python CLIs, MCP servers, and skills. Published on PyPI.",
    tech: ["Python", "MCP", "CLI", "OpenAPI", "PyPI"],
    category: "Agent tooling",
    featured: true,
    openSource: true,
    links: [
      { label: "View on GitHub", href: "https://github.com/zanni098/DuckTap" },
    ],
  },
  {
    slug: "anomalithic",
    title: "Anomalithic",
    tagline: "A model-agnostic runtime for real agent work.",
    description:
      "An open-core agent runtime with MCP, skills, hooks, multi-agent orchestration, and cross-session memory.",
    tech: ["TypeScript", "Agents", "MCP", "Runtime", "Multi-agent"],
    category: "AI / agents",
    featured: true,
    openSource: true,
    links: [
      { label: "View on GitHub", href: "https://github.com/zanni098/Anomalithic" },
    ],
  },
  {
    slug: "birdeye",
    title: "BirdEye",
    tagline: "One hub for every local agent harness.",
    description:
      "Local-first mission control, collective memory, and an MCP gateway for AI agent harnesses. Free, MIT licensed, with no cloud dependency or telemetry.",
    tech: ["TypeScript", "Dashboard", "MCP", "CLI", "Local-first"],
    category: "Developer tooling",
    featured: false,
    openSource: true,
    links: [
      { label: "View on GitHub", href: "https://github.com/zanni098/BirdEye" },
    ],
  },
  {
    slug: "triagekit",
    title: "TriageKit",
    tagline: "Better issue intake for open-source maintainers.",
    description:
      "A GitHub issue-template generator that helps maintainers collect useful bug reports, feature requests, and support requests.",
    tech: ["TypeScript", "GitHub API", "Developer tools"],
    category: "Developer tooling",
    featured: false,
    openSource: true,
    links: [
      { label: "View on GitHub", href: "https://github.com/zanni098/triagekit" },
    ],
  },
  {
    slug: "mj-ord",
    title: "Mjord",
    tagline: "Agentic AI without the terminal.",
    description:
      "An orchestration platform designed to help non-technical users run AI agents without a command line.",
    tech: ["AI agents", "Orchestration", "No-code"],
    category: "AI / agents",
    featured: false,
    openSource: false,
    links: [],
  },
  {
    slug: "markuce",
    title: "Markuce",
    tagline: "Payments for businesses that need more options.",
    description:
      "A fintech payment platform for businesses operating in regions and scenarios underserved by traditional processors.",
    tech: ["Fintech", "Payments", "API"],
    category: "Fintech",
    featured: false,
    openSource: true,
    links: [
      { label: "View on GitHub", href: "https://github.com/zanni098/markuce" },
    ],
  },
  {
    slug: "nutrisnap",
    title: "NutriSnap",
    tagline: "Snap a meal. Understand what is in it.",
    description:
      "An AI nutrition tracker that estimates calories and macros from a meal photo.",
    tech: ["AI vision", "Gemini", "Nutrition", "Mobile"],
    category: "Consumer",
    featured: false,
    openSource: true,
    links: [
      { label: "View on GitHub", href: "https://github.com/zanni098/nutrisnap" },
    ],
  },
  {
    slug: "moviola",
    title: "Moviola",
    tagline: "An open, self-hostable creative studio.",
    description:
      "A unified interface for generating images and video across AI providers. Formerly Vidius.",
    tech: ["AI media", "Image generation", "Video generation", "Self-hosted"],
    category: "AI media",
    featured: false,
    openSource: false,
    links: [],
  },
  {
    slug: "hemdal",
    title: "Hemdal",
    tagline: "A safer home for secrets and environment variables.",
    description:
      "A cross-platform secrets and variable manager built in Rust, with peer-to-peer sync.",
    tech: ["Rust", "Security", "Desktop", "P2P"],
    category: "Security",
    featured: false,
    openSource: true,
    links: [
      { label: "View on GitHub", href: "https://github.com/zanni098/hemdal" },
    ],
  },
  {
    slug: "onramp",
    title: "Onramp",
    tagline: "Non-custodial stablecoin payments.",
    description:
      "Payment infrastructure for direct USDC and USDT settlement on Solana and Polygon.",
    tech: ["Web3", "Stablecoins", "Payments", "Blockchain"],
    category: "Fintech",
    featured: false,
    openSource: true,
    links: [
      { label: "View on GitHub", href: "https://github.com/zanni098/onramp" },
    ],
  },
  {
    slug: "brainiac",
    title: "Brainiac",
    tagline: "Deep research with sources you can follow.",
    description:
      "A research agent with custom LLM API support for deep research and cited sources.",
    tech: ["JavaScript", "Research agents", "Custom LLM APIs", "Citations"],
    category: "AI / agents",
    featured: true,
    openSource: true,
    links: [
      { label: "View on GitHub", href: "https://github.com/zanni098/brainiac" },
    ],
  },
  {
    slug: "the-museum-of-ordinary-objects",
    title: "The Museum of Ordinary Objects",
    tagline: "A public gallery for the things people keep.",
    description:
      "A community gallery where people contribute an everyday object, a photo, and its story. Five themed wings organize the collection, and each contributor can manage their own page.",
    tech: ["Bubble", "AI-assisted layouts", "Authentication", "Collections"],
    category: "Product design & build",
    featured: true,
    openSource: false,
    links: [
      {
        label: "View the Contra project",
        href: "https://contra.com/p/UlEUAvUU-the-museum-of-ordinary-objects-a",
      },
    ],
  },
  {
    slug: "the-glass-run",
    title: "The Glass Run",
    tagline: "Six impossible worlds. One continuous take.",
    description:
      "A 30-second AI film follows one runner through six worlds, with a faint preview in each glass door and a final room that reveals the whole journey as a drawing.",
    tech: ["Seedance 2.5", "CapCut Video Studio", "One-take film", "13 reference plates"],
    category: "Generative film",
    featured: true,
    openSource: false,
    links: [
      { label: "Watch the film", href: "https://youtu.be/GecopqcKAPE" },
      {
        label: "View the Contra project",
        href: "https://contra.com/p/OXqPE3bB-the-glass-run-a",
      },
    ],
  },
] as const;

export const featuredProjects = projects.filter((project) => project.featured);
