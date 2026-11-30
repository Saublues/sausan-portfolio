import { PROJECT_THEMES } from "@/data/themes";
import type { Project } from "@/types/project";

export const unslouchProject: Project = {
  slug: "unslouch",
  tier: "hero",
  title: "UnSlouch",
  year: "2026",
  discipline: "Applied ML & Ergonomics",
  metadataLine: "Applied ML & Ergonomics, 2026",
  role: "Computer Vision, ML Integration & Full-Stack Developer",
  client: "Computer Vision Project, Ergonomic Desk Health",
  summary:
    "Privacy-first webcam posture monitor running CPU-only ML inference with configurable dwell-time alerts and zero video storage.",
  cover: {
    src: "/images/projects/unslouch-ui.webp",
    alt: "UnSlouch real-time webcam posture monitoring application",
    width: 1440,
    height: 900,
  },
  previewVideo: "/videos/hero/unslouch.mp4",
  theme: PROJECT_THEMES.unslouch,
  links: [],
  context: [
    "UnSlouch tracks head-and-shoulder posture continuously through a standard laptop webcam during desk sessions, classifying upright versus slouching alignment on CPU hardware without requiring a GPU.",
    "Designed for realistic daily focus: a configurable 5–10 second dwell tolerance filters out brief leaning, a Picture-in-Picture pop-up keeps status visible across browser tabs, and video frames are never recorded or stored.",
  ],
  slides: [
    {
      src: "/images/projects/unslouch-ui.webp",
      alt: "UnSlouch posture detection live landing and webcam preview",
      title: "Real-Time Posture Workspace",
      caption:
        "Live webcam posture classification paired with dwell-time countdown, Picture-in-Picture status, and 7-day ergonomic trends.",
      width: 1440,
      height: 900,
    },
  ],
  approach: [
    {
      title: "CPU-Only ML Posture Pipeline",
      detail:
        "Combined MediaPipe Pose landmark extraction with a trained scikit-learn classifier served via FastAPI threadpools for low-latency CPU inference.",
    },
    {
      title: "Anti-False-Alarm Dwell & Privacy Engine",
      detail:
        "Evaluated sustained slouch duration across user-defined 5–10s windows with 5 alert tones, discarding raw frames immediately and storing only text session metrics in SQLite.",
    },
    {
      title: "Multi-View Ergonomic Frontend",
      detail:
        "Built React 19, Vite, and Recharts views for Live Monitoring, cross-tab Picture-in-Picture overlays, optional 15–60 min stretch reminders, and 7-day trend history.",
    },
  ],
  coreInsight:
    "Adding a configurable 5–10 second dwell threshold turns a noisy frame-by-frame posture classifier into a calm ergonomic tool people actually keep running all day.",
  outcomes: [
    {
      label: "Privacy Model",
      metric: "Zero Video",
      description:
        "Webcam frames are evaluated in memory and discarded; only timestamp, duration, and probability are stored.",
    },
    {
      label: "Hardware Target",
      metric: "CPU Only",
      description:
        "Runs reliably on standard laptops without dedicated GPU hardware.",
    },
    {
      label: "Alert Tuning",
      metric: "5–10s Dwell",
      description:
        "Configurable tolerance window with 5 tones, PiP pop-out, and 7-day Recharts history.",
    },
  ],
  stack: [
    "React",
    "Vite",
    "Python",
    "FastAPI",
    "MediaPipe",
    "OpenCV",
    "scikit-learn",
    "SQLite",
    "Recharts",
  ],
};
