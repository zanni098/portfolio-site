export interface Certification {
  issuer: "Anthropic" | "OpenAI Academy";
  title: string;
}

export const certifications: readonly Certification[] = [
  { issuer: "Anthropic", title: "Building with the Claude API" },
  { issuer: "Anthropic", title: "Building effective human-agent teams (beta)" },
  {
    issuer: "Anthropic",
    title: "Deploying Claude Enterprise with confidence: The five decisions that shape your rollout",
  },
  { issuer: "Anthropic", title: "Claude with Google Cloud's Vertex AI" },
  { issuer: "Anthropic", title: "Claude with Amazon Bedrock" },
  { issuer: "Anthropic", title: "Claude Code in action" },
  { issuer: "Anthropic", title: "Introduction to Model Context Protocol" },
  { issuer: "Anthropic", title: "Introduction to Claude Tag" },
  { issuer: "Anthropic", title: "Introduction to Claude Cowork" },
  { issuer: "Anthropic", title: "Claude Platform 101" },
  { issuer: "Anthropic", title: "Claude Code 101" },
  { issuer: "Anthropic", title: "AI Fluency for students" },
  { issuer: "Anthropic", title: "Introduction to subagents" },
  { issuer: "Anthropic", title: "Introduction to agent skills" },
  { issuer: "Anthropic", title: "AI Fluency for small businesses" },
  { issuer: "Anthropic", title: "AI Fluency for pK–12 educators" },
  { issuer: "Anthropic", title: "AI Fluency for pK-12 Train the Trainer" },
  { issuer: "Anthropic", title: "AI Fluency for nonprofits" },
  { issuer: "Anthropic", title: "AI capabilities and limitations" },
  { issuer: "Anthropic", title: "AI Fluency: Framework and foundations" },
  { issuer: "Anthropic", title: "Claude 101" },
  { issuer: "Anthropic", title: "AI Fluency for educators" },
  { issuer: "Anthropic", title: "AI Fluency for creative work" },
  { issuer: "Anthropic", title: "AI Fluency for builders" },
  { issuer: "OpenAI Academy", title: "AI Foundations" },
] as const;
