import { mediaUrl } from "@/lib/media";

export const categories = [
  "2D Explainers",
  "SaaS Animations",
  "Podcast Edits",
  "Documentaries",
  "AI Videos",
  "Reels",
  "Graphic Designs",
] as const;

export type Category = (typeof categories)[number];
export type WorkCategory = Category;

export type Work = {
  slug: string;
  title: string;
  category: WorkCategory;
  client: string;
  description: string;
  quote?: string;
  featured?: boolean;
  vertical?: boolean;
};

export const works: Work[] = [
  {
    slug: "main-showreel-2026",
    title: "Main Showreel 2026",
    category: "SaaS Animations",
    client: "Showreel",
    description: "A cut of motion, explainers, reels, and brand films from the last year.",
    featured: true,
  },
  {
    slug: "blueprint-of-life",
    title: "The Blueprint of Life",
    category: "2D Explainers",
    client: "Explainer",
    description: "A long-form 2D explainer that turns a dense idea into a clear visual story.",
    featured: true,
  },
  {
    slug: "creative-edge-of-tomorrow",
    title: "The Creative Edge of Tomorrow",
    category: "2D Explainers",
    client: "Explainer",
    description: "Motion-led storytelling about where creative work is heading next.",
  },
  {
    slug: "character-click-01",
    title: "Character Click",
    category: "2D Explainers",
    client: "Motion study",
    description: "A short character beat built for timing, squash, and personality.",
  },
  {
    slug: "star-animation",
    title: "Star Animation",
    category: "2D Explainers",
    client: "Motion study",
    description: "A compact animation test focused on shape, rhythm, and finish.",
  },
  {
    slug: "cruel-intern",
    title: "Cruel Intern",
    category: "2D Explainers",
    client: "For Loop Showup",
    description: "A character-led short with comic timing and a sharp visual punchline.",
    featured: true,
  },
  {
    slug: "for-loop-showup",
    title: "For Loop Showup",
    category: "2D Explainers",
    client: "For Loop Showup",
    description: "A short ident that introduces the show with speed and personality.",
  },
  {
    slug: "branding-beez",
    title: "Branding Beez",
    category: "SaaS Animations",
    client: "Branding Beez",
    description: "Motion graphics for a product brand that needs to feel fast and sharp.",
    featured: true,
  },
  {
    slug: "bb-out-2",
    title: "BB Out",
    category: "SaaS Animations",
    client: "Branding Beez",
    description: "A branded outro sting with clean type and product energy.",
  },
  {
    slug: "go-kacheri-logo",
    title: "Go Kacheri Logo",
    category: "SaaS Animations",
    client: "Go Kacheri",
    description: "A logo reveal built to land in a few seconds and stay memorable.",
  },
  {
    slug: "hook-part",
    title: "Hook Part",
    category: "SaaS Animations",
    client: "SaaS",
    description: "An opening hook designed to stop the scroll and set up the product.",
  },
  {
    slug: "greylock",
    title: "Greylock",
    category: "Reels",
    client: "Greylock",
    description: "A vertical reel cut for pace, captions, and a strong first second.",
    featured: true,
    vertical: true,
  },
  {
    slug: "insight-partners",
    title: "Insight Partners",
    category: "Reels",
    client: "Insight Partners",
    description: "Short-form storytelling shaped for social feeds and repeat viewing.",
    vertical: true,
  },
  {
    slug: "higgsfield",
    title: "Higgsfield",
    category: "Reels",
    client: "Higgsfield",
    description: "A social cut with tight edits and a visual hook up front.",
    vertical: true,
  },
  {
    slug: "220-reels",
    title: "2&20 Reels",
    category: "Reels",
    client: "2&20",
    description: "A reel package built for vertical viewing and quick comprehension.",
    vertical: true,
  },
  {
    slug: "final-reels-3-1",
    title: "Final Reels 3.1",
    category: "Reels",
    client: "Social",
    description: "A finished reel pass with pacing, type, and sound locked together.",
    vertical: true,
  },
  {
    slug: "a16z-trailer",
    title: "A16z Trailer",
    category: "Podcast Edits",
    client: "a16z",
    description: "A trailer edit that frames the conversation and sells the full episode.",
    featured: true,
  },
  {
    slug: "koerner-podcast",
    title: "The Koerner Podcast",
    category: "Podcast Edits",
    client: "Koerner",
    description: "A podcast reel that keeps the conversation moving without losing the point.",
    vertical: true,
  },
  {
    slug: "podcast-video-1",
    title: "Podcast Edit 01",
    category: "Podcast Edits",
    client: "Podcast",
    description: "A talking-head edit with rhythm, cutaways, and clean audio pacing.",
  },
  {
    slug: "podcast-video-2",
    title: "Podcast Edit 02",
    category: "Podcast Edits",
    client: "Podcast",
    description: "A longer podcast cut built to hold attention across a full segment.",
  },
  {
    slug: "coke-ad",
    title: "Coke Ad",
    category: "AI Videos",
    client: "Concept",
    description: "An AI-assisted commercial concept with cinematic product motion.",
    featured: true,
  },
  {
    slug: "documentary-01",
    title: "Super Bowl VII",
    category: "Documentaries",
    client: "Documentary",
    description: "A documentary cut on the 1972 Miami Dolphins and the road to Super Bowl VII.",
    featured: true,
  },
  {
    slug: "documentary-02",
    title: "Miami Dolphins",
    category: "Documentaries",
    client: "Documentary",
    description: "A franchise documentary covering the early Dolphins years, from the $2.7 million start to the Csonka era.",
  },
];

export const featuredWorks = works.filter((work) => work.featured);

export const heroThumbs = [
  "coke-ad",
  "go-kacheri-logo",
  "star-animation",
  "character-click-01",
  "hook-part",
  "for-loop-showup",
  "branding-beez",
  "bb-out-2",
  "greylock",
  "higgsfield",
  "a16z-trailer",
  "cruel-intern",
  "creative-edge-of-tomorrow",
  "insight-partners",
] as const;

export const clients = [
  "a16z",
  "Greylock",
  "Insight Partners",
  "Koerner",
  "Higgsfield",
  "Branding Beez",
  "Go Kacheri",
  "Coke Concept",
];

export function workMedia(work: Work) {
  return {
    src: mediaUrl("full", work.slug),
    loop: mediaUrl("loops", work.slug),
    poster: mediaUrl("posters", work.slug),
  };
}

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}

export function worksByCategory(category: Category) {
  return works.filter((work) => work.category === category);
}
