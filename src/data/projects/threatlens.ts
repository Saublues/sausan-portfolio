import { PROJECT_THEMES } from "@/data/themes";
import type { Project } from "@/types/project";

export const threatlensProject: Project = {
  slug: "threatlens",
  tier: "hero",
  title: "ThreatLens",
  year: "2026",
  discipline: "Cybersecurity & Anti-Scam",
  metadataLine: "Cybersecurity & Anti-Scam, 2026",
  role: "Full-Stack & Frontend Systems Architecture",
  client: "MITWEEK Competition",
  summary:
    "Multi-vector scam investigation platform inspecting phishing links, spoofed +62 numbers, and Android APKs inside isolated sandboxes.",
  cover: {
    src: "/images/projects/threatlens-live.webp",
    alt: "ThreatLens anti-scam investigation platform interface",
    width: 1440,
    height: 900,
  },
  previewVideo: "/videos/hero/threatlens.mp4",
  theme: PROJECT_THEMES.threatlens,
  links: [],
  context: [
    "ThreatLens protects Indonesian users against escalating digital fraud, including fake wedding APK invitations, bank OTP phishing, and bogus courier links, through three integrated pillars: Recognize, Learn, and Act.",
    "URL inspection runs inside an isolated, non-root Chromium worker routed through a DNS-pinning egress proxy to block SSRF, while phone scanning checks +62 E.164 reputation and static APK inspection runs up to 50 MB without executing untrusted code.",
  ],
  slides: [
    {
      src: "/images/projects/threatlens-live.webp",
      alt: "ThreatLens Recognize multi-vector scam scanner interface",
      title: "Recognize Multi-Vector Scanner",
      caption:
        "Unified investigation workflow covering phishing URLs, Indonesian +62 phone numbers, and static Android APK packages.",
      width: 1440,
      height: 900,
    },
  ],
  approach: [
    {
      title: "Isolated Multi-Service Scan Topology",
      detail:
        "Separated public Go API, Python/LangGraph orchestration, sandboxed Chromium egress worker, and read-only no-internet APK analyzer using HMAC-derived scoped service keys.",
    },
    {
      title: "Deterministic Risk Engine & Explainable Evidence",
      detail:
        "Combines static Androguard manifest rules, zip-bomb pre-checks, and brand impersonation rules into 0–100 risk scores with plain-language evidence summaries.",
    },
    {
      title: "Fast First-Paint Frontend under Strict CSP",
      detail:
        "Built on Next.js 16, React 19, and Tailwind CSS v4 with offline-bundled icon subsets, Cloudflare Turnstile, and Google OAuth via Supabase.",
    },
  ],
  coreInsight:
    "Keeping static APK extraction strictly inside a no-internet, read-only container separates threat investigation from execution risk while still returning plain-language verdicts in seconds.",
  outcomes: [
    {
      label: "Scan Vectors",
      metric: "3 Engines",
      description:
        "Sandboxed URL browser worker, +62 phone reputation lookup, and 50 MB static APK analyzer.",
    },
    {
      label: "Local Coverage",
      metric: "80+ Brands",
      description:
        "Brand impersonation detection tuned for Indonesian banks and e-commerce platforms.",
    },
    {
      label: "Containment",
      metric: "Zero Execution",
      description:
        "Non-root read-only APK container with no outbound internet route and opt-in VirusTotal hashing.",
    },
  ],
  stack: [
    "Next.js",
    "TypeScript",
    "Go",
    "Python",
    "LangGraph",
    "Playwright",
    "Androguard",
    "Supabase",
    "Docker",
  ],
};
