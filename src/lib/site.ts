/**
 * Site-wide configuration — single source of truth for SEO.
 */
import { publicEnv } from "@/env";

export const siteConfig = {
  name: "Asad Jehan Zeb",
  description:
    "Agentic engineer and generative filmmaker building AI runtimes, developer tools, and products. Founder of Symbiothus in Islamabad, Pakistan.",
  url: publicEnv.NEXT_PUBLIC_SITE_URL ?? "https://asadsinc.vercel.app",
  ogImage: "/open-graph.png",
  twitterHandle: "@zanni098",
  author: "Asad Jehan Zeb",
  themeColor: "#0a0a0a",
  location: "Islamabad, Pakistan",
  available: true,
  social: {
    github: "https://github.com/zanni098",
    linkedin: "https://www.linkedin.com/in/asad-jehan-zeb-66b920276",
    contra: "https://contra.com/zucchhini/work?r=zucchhini",
    youtube: "https://youtube.com/@theboringstudio-w9b",
    medium: "https://medium.com/@zuhaibkhann098",
    twitter: "https://x.com/User1013106",
    instagram: "https://www.instagram.com/zuhaib._.official",
  },
} as const;
