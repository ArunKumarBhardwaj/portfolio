/* ------------------------------------------------------------------ */
/* All portfolio content lives here so sections stay presentational.  */
/* ------------------------------------------------------------------ */

export const SITE = {
  name: "Arun Kumar Bhardwaj",
  shortName: "Arun Bhardwaj",
  role: "React Native & Expo Engineer",
  url: "https://arunbhardwaj.vercel.app",
  location: "Chandigarh, India",
  timeZone: "Asia/Kolkata",
  email: "bhardwajarun38@gmail.com",
  phone: "+91 8859099380",
  available: true,
};

export const LINKS = {
  github: "https://github.com/ArunKumarBhardwaj",
  linkedin: "https://www.linkedin.com/in/arun-bhardwaj-b1828b210",
  company: "https://www.linkedin.com/company/itechnolabs-ca/posts/?feedView=all",
  resume: "/ARUN_RESUME.pdf",
};

/**
 * Professional experience is counted from this month. Computed at build
 * time so the number never goes stale between deploys.
 */
const CAREER_START = { year: 2023, month: 1 }; // Jan 2023

export function experience(now = new Date()) {
  const months =
    (now.getFullYear() - CAREER_START.year) * 12 +
    (now.getMonth() + 1 - CAREER_START.month);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return {
    years,
    months: rest,
    short: rest ? `${years} yrs ${rest} mos` : `${years} yrs`,
    long: rest
      ? `${years} years and ${rest} month${rest === 1 ? "" : "s"}`
      : `${years} years`,
  };
}

export type MockKind = "mergata" | "swivics" | "wedsuite" | "mezzo" | "pov";

export type Project = {
  name: string;
  tagline: string;
  summary: string;
  highlights: string[];
  stack: string[];
  mock: MockKind;
  /** Accent used for the project's stage and mockup. */
  accent: string;
  links?: { label: string; href: string }[];
};

export const PROJECTS: Project[] = [
  {
    name: "Mergata",
    tagline: "Community super-app for the Albanian diaspora",
    summary:
      "Live border wait times, rideshares, jobs and housing in one app. Geofencing quietly prompts travellers near a crossing for a crowdsourced wait-time report.",
    highlights: [
      "Geofenced prompts that fire only near border crossings",
      "Crowdsourced wait times, rideshares, jobs and housing",
      "Shipped to both stores from a single Expo codebase",
    ],
    stack: ["Expo", "TypeScript", "Geofencing", "Google Maps"],
    mock: "mergata",
    accent: "#e5484d",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/mergata/id6753675571",
      },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.mergata.ride.app",
      },
    ],
  },
  {
    name: "Swivics",
    tagline: "Corporate mobility with recurring rides",
    summary:
      "Separate customer and driver apps for scheduled, recurring commutes. Background location keeps running through Android Doze and OEM battery killers on Samsung, Xiaomi and Oppo.",
    highlights: [
      "Background tracking that survives aggressive OEM battery savers",
      "Recurring ride scheduling for corporate commutes",
      "Separate customer and driver apps, both live on the App Store",
    ],
    stack: ["Expo", "Background location", "Maps", "Push"],
    mock: "swivics",
    accent: "#3e63dd",
    links: [
      {
        label: "Customer app",
        href: "https://apps.apple.com/us/app/swivics/id6759370893",
      },
      {
        label: "Driver app",
        href: "https://apps.apple.com/us/app/swivics-driver/id6759370949",
      },
    ],
  },
  {
    name: "WedSuite",
    tagline: "Wedding planning with an AI assistant",
    summary:
      "A planning companion with a streaming AI assistant built on Server-Sent Events and RAG over a vector DB, plus budgets, guest RSVPs, timelines and calendar sync.",
    highlights: [
      "Token-by-token AI replies over SSE, grounded with RAG",
      "RevenueCat in-app purchases and subscription tiers",
      "Budget tracking, RSVP management and calendar sync",
    ],
    stack: ["React Native", "Expo", "SSE", "RevenueCat"],
    mock: "wedsuite",
    accent: "#d6409f",
  },
  {
    name: "Mezzo",
    tagline: "Real-time e-scooter rentals",
    summary:
      "Live scooter telemetry streamed from Teltonika IoT devices over WebSockets, geofenced parking zones, route polylines and Stripe-powered pay-as-you-go wallets.",
    highlights: [
      "WebSocket telemetry from Teltonika IoT hardware",
      "Geofenced parking and live route polylines",
      "Stripe wallet top-ups and pay-as-you-go billing",
    ],
    stack: ["Expo", "WebSockets", "IoT", "Stripe"],
    mock: "mezzo",
    accent: "#30a46c",
  },
  {
    name: "POV",
    tagline: "Short-video social app",
    summary:
      "Reels and stories over HLS with prefetching for instant playback, FFmpeg compression, background uploads for large media, in-app editing and real-time chat.",
    highlights: [
      "HLS streaming with prefetch for zero-wait playback",
      "FFmpeg compression and a background upload service",
      "IMG.LY editor, WebSocket chat and FCM notifications",
    ],
    stack: ["React Native", "HLS", "FFmpeg", "Firebase"],
    mock: "pov",
    accent: "#8e4ec6",
  },
];

export const MORE_PROJECTS = [
  {
    name: "MyDoormat",
    summary:
      "Tenant and landlord apps with three roles, Twilio chat, Branch.io invite links and automated Stripe rent payments.",
    stack: "React Native · Twilio · Stripe",
  },
  {
    name: "JOBR POS",
    summary:
      "A POS, customer and driver app suite with live driver tracking for dispatch and Stripe in-store checkout.",
    stack: "React Native · Maps · Stripe",
  },
];

export type Role = {
  period: string;
  role: string;
  company: string;
  place: string;
  href?: string;
  current?: boolean;
  points: string[];
};

export const EXPERIENCE: Role[] = [
  {
    period: "Oct 2024 — Now",
    role: "Software Engineer",
    company: "iTechnolabs",
    place: "Mohali, Punjab",
    href: LINKS.company,
    current: true,
    points: [
      "Lead cross-platform features in React Native and Expo, owning UI architecture, navigation and state management.",
      "Integrate third-party SDKs: Stripe, Google Maps, real-time chat and push notifications.",
      "Own the EAS build and release pipeline for iOS and Android, sustaining 99.9% crash-free releases.",
    ],
  },
  {
    period: "May 2023 — Sep 2024",
    role: "Freelance Next.js Developer",
    company: "Asterism Advisory",
    place: "Remote",
    points: [
      "Built and deployed the marketing site on Next.js, Tailwind CSS and Vercel.",
      "Secured the contact flow with Resend and IP-based rate limiting; content managed in Sanity.",
    ],
  },
  {
    period: "Jan 2023 — Mar 2023",
    role: "Software Development Engineer I",
    company: "Veative Labs",
    place: "Noida, U.P.",
    points: [
      "Built 1:1 and group video learning sessions with GetStream for a career-readiness EdTech app.",
      "Worked directly with clients to turn requirements into specs and API decisions.",
    ],
  },
  {
    period: "Apr 2021 — Oct 2022",
    role: "React Native Developer",
    company: "SheThink",
    place: "Indore, M.P.",
    points: [
      "Delivered client and in-house cross-platform apps end-to-end.",
      "Ran the full store release process for two client apps on Google Play and the App Store.",
    ],
  },
];

export const STACK_MARQUEE = [
  "React Native",
  "Expo",
  "EAS Build",
  "TypeScript",
  "Config plugins",
  "Native modules",
  "Next.js",
  "Node.js",
  "Stripe",
  "RevenueCat",
  "Firebase",
  "Supabase",
  "Convex",
  "GraphQL",
  "WebSockets",
  "Google Maps",
];

export const TOOLBOX = [
  {
    group: "Mobile",
    items: [
      "React Native",
      "Expo",
      "EAS Build & Submit",
      "Native modules",
      "Config plugins",
      "Xcode",
      "Android Studio",
    ],
  },
  {
    group: "Web",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js"],
  },
  {
    group: "Data & services",
    items: [
      "REST",
      "GraphQL",
      "WebSockets",
      "Firebase",
      "Supabase",
      "Convex",
      "MongoDB",
    ],
  },
  {
    group: "Workflow",
    items: ["Git", "pnpm", "Bun", "Jest", "Cursor", "Claude Code"],
  },
];

export const EDUCATION = [
  {
    degree: "Master of Computer Applications",
    school: "Graphic Era University, Dehradun",
    years: "2019 — 2021",
  },
  {
    degree: "Bachelor of Computer Applications",
    school: "Graphic Era University, Dehradun",
    years: "2016 — 2019",
  },
];
