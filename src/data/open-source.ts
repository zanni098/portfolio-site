export interface ContributionProject {
  name: string;
  description: string;
  stars: string;
  url: string;
  role: string;
}

export const majorContributions: readonly ContributionProject[] = [
  {
    name: "OpenClaw",
    description:
      "An open-source AI agent framework. Contributions span the core runtime, tool integrations, and community infrastructure.",
    stars: "395K+",
    url: "https://github.com/openclaw/openclaw",
    role: "Contributor",
  },
  {
    name: "promptfoo",
    description:
      "An open-source framework for evaluating prompts, agents, and AI systems. Contributions include evaluation pipelines, provider integrations, and developer tooling.",
    stars: "28K+",
    url: "https://github.com/promptfoo/promptfoo",
    role: "Contributor",
  },
  {
    name: "OpenClaude",
    description:
      "An open-source coding-agent CLI that works across hosted and local model providers.",
    stars: "34K+",
    url: "https://github.com/Twigpine/openclaude",
    role: "Contributor",
  },
] as const;
