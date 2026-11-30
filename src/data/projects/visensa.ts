import { PROJECT_THEMES } from "@/data/themes";
import type { Project } from "@/types/project";

export const visensaProject: Project = {
  slug: "visensa",
  tier: "hero",
  title: "Visensa",
  year: "2026",
  discipline: "Computer Vision & Rehabilitation",
  metadataLine: "Computer Vision, AMCC Finalist, 2026",
  role: "Full-Stack & Real-Time 3D Frontend Developer",
  client: "AMCC 2026 National Finalist, Digital Healthcare",
  summary:
    "Browser-based 3D kinematic hand rehabilitation powered by real-time webcam landmark telemetry with zero external sensors.",
  cover: {
    src: "/images/projects/visensa-1.jpg",
    alt: "Visensa 3D kinematic hand motion tracking interface in browser",
    width: 1440,
    height: 900,
  },
  previewVideo: "/videos/hero/visensa.mp4",
  theme: PROJECT_THEMES.visensa,
  links: [
    { label: "Live site", href: "https://visensa.vercel.app/", external: true },
  ],
  context: [
    "Visensa brings hand and wrist physical rehabilitation directly into a standard web browser without specialized hardware gloves.",
    "Using a device webcam, it captures 21 3D hand landmarks in real time, computes wrist joint angles and quaternion rotations, and logs daily accuracy metrics for clinical evaluation.",
  ],
  slides: [
    {
      src: "/images/projects/visensa-1.jpg",
      alt: "Visensa 3D bone mapping and wrist angle telemetry",
      title: "3D Motion-Tracking Telemetry",
      caption:
        "Real-time 3D bone mapping and wrist joint angle telemetry running directly inside the browser.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/visensa-2.jpg",
      alt: "Visensa clinical progress dashboard",
      title: "Clinical Progress Dashboard",
      caption:
        "Daily session monitoring, kinematic accuracy trends, and structured clinician review.",
      width: 1440,
      height: 900,
    },
  ],
  approach: [
    {
      title: "3D Bone Mapping & Quaternion Kinematics",
      detail:
        "Translated 21 hand landmark coordinates into continuous quaternion rotations and measurable wrist joint angles.",
    },
    {
      title: "30 FPS Browser Rendering Pipeline",
      detail:
        "Integrated Kalidokit kinematic solvers with Three.js to animate virtual hand feedback smoothly on client hardware.",
    },
    {
      title: "Clinical Session Telemetry",
      detail:
        "Built modular React/Next.js progress views connected to Express.js and Supabase (PostgreSQL) for session history logging.",
    },
  ],
  coreInsight:
    "Combining Three.js and Kalidokit directly on the client proves high-precision kinematic therapy can run on any laptop webcam without expensive sensor gloves.",
  outcomes: [
    {
      label: "Hardware Cost",
      metric: "$0 Sensor",
      description:
        "Runs from a standard webcam, removing external rehabilitation sensor hardware.",
    },
    {
      label: "Tracking Rate",
      metric: "30 FPS",
      description:
        "Continuous real-time kinematic calculation and 3D bone rendering.",
    },
    {
      label: "Recognition",
      metric: "Finalist",
      description:
        "Selected as National Finalist at the AMCC 2026 digital innovation competition.",
    },
  ],
  stack: [
    "React",
    "Next.js",
    "Three.js",
    "Kalidokit",
    "Computer Vision",
    "Express.js",
    "Supabase",
  ],
};
