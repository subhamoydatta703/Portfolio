import type { StaticImageData } from "next/image";
import rexa from "../../public/projects/rexa.png";
import inference from "../../public/projects/inference.png";
import docsense from "../../public/projects/docsense.png";
import gitlens from "../../public/projects/gitlens.jpg";
import marin from "../../public/projects/marin.png";
import somoy from "../../public/projects/somoy.png";
import tranche from "../../public/projects/tranche.png";
import resumark from "../../public/projects/resumark.png";
import shelflife from "../../public/projects/shelflife.png";
import originalDetails from "@/data/project-details.json";

export interface PortfolioProject {
  name: string;
  kind: string;
  version?: string;
  description: string;
  tags: string;
  repo: string;
  url?: string;
  action?: string;
  screenshot: StaticImageData;
  imageAlt: string;
  theme: string;
  /** Original technical details and links retained from the previous site. */
  details: (typeof originalDetails)[number];
}

function details(title: string) {
  const project = originalDetails.find((item) => item.title === title);
  if (!project) throw new Error(`Missing original project details: ${title}`);
  return project;
}

export const featuredProjects: PortfolioProject[] = [
  {
    name: "REXA",
    kind: "CLI coding agent",
    version: "v3.0.0",
    description:
      "Multi-model coding agent with Plan and Act modes, Docker isolation, dual guardrails and cloud memory.",
    tags: "TypeScript · Bun · Docker · Multi-Model",
    repo: "REXA",
    url: "https://npmjs.com/package/rexa-agent",
    action: "Package",
    screenshot: rexa,
    imageAlt:
      "REXA v3 COSMOS terminal showing its multi-model agent harness and Plan and Act modes",
    theme: "rexa",
    details: details("REXA"),
  },
  {
    name: "Inference",
    kind: "Multi-model inference",
    description:
      "Runs candidate models in parallel, evaluates answers and returns one considered response via a single API.",
    tags: "TypeScript · Bun · Express · Next.js · PostgreSQL",
    repo: "AI-Inference-Platform",
    url: "https://inferenceai.vercel.app",
    action: "Live demo",
    screenshot: inference,
    imageAlt:
      "Inference developer console showing multi-model API integration docs and query endpoint",
    theme: "inference",
    details: details("Inference"),
  },
  {
    name: "DocSense",
    kind: "Document intelligence",
    description:
      "Ask questions across PDFs, websites, YouTube videos and text with source-grounded citations and rate limiting.",
    tags: "pgvector · Redis · BullMQ · AWS S3",
    repo: "DocSense",
    url: "https://docsense-app.vercel.app",
    action: "Live demo",
    screenshot: docsense,
    imageAlt:
      "DocSense document intelligence homepage with supported document sources",
    theme: "docsense",
    details: details("DocSense"),
  },
];

export const moreProjects: PortfolioProject[] = [
  {
    name: "Tranche",
    kind: "AI milestone payments",
    description:
      "Turns client briefs into AI-generated milestone plans, verifies deliveries with machine checks and releases PayPal payments via human approval gates.",
    tags: "Next.js · TypeScript · PostgreSQL · Drizzle · PayPal · Gemini",
    repo: "tranche-fork",
    url: "https://tranche.arpansarkar.tech/",
    action: "Live demo",
    screenshot: tranche,
    imageAlt:
      "Tranche cash-flow dashboard showing held funds, released PayPal payments and deal timeline",
    theme: "tranche",
    details: details("Tranche"),
  },
  {
    name: "GitLens",
    kind: "AI portfolio reviewer",
    description:
      "Analyzes up to 50 GitHub repositories with FastAPI, BullMQ workers and OpenRouter to suggest role-focused improvements.",
    tags: "Python · FastAPI · Redis · BullMQ · PostgreSQL",
    repo: "GitLens",
    screenshot: gitlens,
    imageAlt:
      "GitLens dashboard showing analyzed GitHub repositories and AI portfolio assessment",
    theme: "gitlens",
    details: details("GitLens"),
  },
  {
    name: "Marin",
    kind: "Voice AI companion",
    description:
      "A full-duplex voice companion with local Whisper transcription, interruption handling and emotion-aware speech.",
    tags: "Python · Whisper · Gemini · CUDA",
    repo: "Marin",
    screenshot: marin,
    imageAlt:
      "Marin voice companion showing hands-free listening and live transcript",
    theme: "marin",
    details: details("Marin"),
  },
  {
    name: "somoy",
    kind: "TypeScript agent SDK",
    description:
      "A provider-agnostic SDK for building agents with typed tools, handoffs and explicit failure states.",
    tags: "TypeScript · Zod · Gemini · OpenAI",
    repo: "Somoy-Agent-SDK",
    url: "https://npmjs.com/package/@subhamoy/somoy",
    action: "Package",
    screenshot: somoy,
    imageAlt: "The @subhamoy/somoy package published on npm",
    theme: "somoy",
    details: details("somoy"),
  },
  {
    name: "Resumark",
    kind: "AI resume analysis",
    description:
      "Resume analysis with Gemini, asynchronous processing, authentication and cloud storage.",
    tags: "Express · PostgreSQL · BullMQ · AWS S3",
    repo: "Resumark",
    url: "https://resumark-webapp.vercel.app/",
    action: "Live demo",
    screenshot: resumark,
    imageAlt: "Resumark resume analysis homepage and document audit preview",
    theme: "resumark",
    details: details("Resumark"),
  },
  {
    name: "ShelfLife",
    kind: "Household inventory",
    description:
      "Pantry inventory and expiry tracking, with authenticated REST APIs and MongoDB storage.",
    tags: "Node.js · Express · MongoDB · JWT",
    repo: "Shelf-Life",
    url: "https://shelflifwebapp.vercel.app/",
    action: "Live demo",
    screenshot: shelflife,
    imageAlt: "ShelfLife household inventory sign-in screen",
    theme: "shelflife",
    details: details("ShelfLife"),
  },
];
