export interface FilmProject {
  title: string;
  role: string;
  description: string;
  productionNote: string;
  watchUrl: string;
  watchLabel: string;
  contraUrl?: string;
}

export const films: readonly FilmProject[] = [
  {
    title: "The Glass Run",
    role: "Creator & director",
    description:
      "A runner sprints through six impossible worlds without opening a door. Each pane hints at the world beyond it; the last room reveals the whole run as a drawing.",
    productionNote:
      "A 30-second continuous take made in CapCut Video Studio with Seedance 2.5, using 13 reference plates and a beat-ordered prompt.",
    watchUrl: "https://youtu.be/GecopqcKAPE",
    watchLabel: "Watch the film",
    contraUrl: "https://contra.com/p/OXqPE3bB-the-glass-run-a",
  },
  {
    title: "The Boring Studio",
    role: "Creator",
    description:
      "A home for experimental generative filmmaking, cinematic short films, and new ways to work with AI video tools.",
    productionNote:
      "Follow the channel for new films and experiments.",
    watchUrl: "https://youtube.com/@theboringstudio-w9b",
    watchLabel: "Visit the channel",
  },
] as const;
