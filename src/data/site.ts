/* All portfolio content lives here; the page only lays it out. */

export const SITE = {
  name: "Arun Kumar Bhardwaj",
  role: "React Native & Expo engineer",
  url: "https://arunbhardwaj.vercel.app",
  location: "Chandigarh, India",
  timeZone: "Asia/Kolkata",
  email: "bhardwajarun38@gmail.com",
  phone: "+91 8859099380",
  years: 4,
};

export const LINKS = {
  github: "https://github.com/ArunKumarBhardwaj",
  linkedin: "https://www.linkedin.com/in/arun-bhardwaj-b1828b210",
  resume: "/ARUN_RESUME.pdf",
};

export type Project = {
  name: string;
  summary: string;
  stack: string;
  links?: { label: string; href: string }[];
};

export const PROJECTS: Project[] = [
  {
    name: "Mergata",
    summary:
      "Community app for the Albanian diaspora with live border wait times, rideshares, jobs and housing. Geofencing asks travellers near a crossing to report the wait.",
    stack: "Expo, geofencing, Google Maps",
    links: [
      { label: "App Store", href: "https://apps.apple.com/in/app/mergata/id6753675571" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.mergata.ride.app",
      },
    ],
  },
  {
    name: "Swivics",
    summary:
      "Corporate rides on a recurring schedule, with separate customer and driver apps. Background location keeps running through Android Doze and the battery savers on Samsung, Xiaomi and Oppo.",
    stack: "Expo, background location, maps",
    links: [
      { label: "Customer app", href: "https://apps.apple.com/us/app/swivics/id6759370893" },
      { label: "Driver app", href: "https://apps.apple.com/us/app/swivics-driver/id6759370949" },
    ],
  },
  {
    name: "WedSuite",
    summary:
      "Wedding planner with an AI assistant that streams its answers over SSE, using RAG over a vector database. Budgets, RSVPs, timelines, calendar sync and RevenueCat subscriptions.",
    stack: "React Native, Expo, SSE, RevenueCat",
  },
  {
    name: "Mezzo",
    summary:
      "E-scooter rentals. Live telemetry from Teltonika IoT devices over WebSockets, geofenced parking, route polylines and Stripe pay-as-you-go wallets.",
    stack: "Expo, WebSockets, Stripe",
  },
  {
    name: "POV",
    summary:
      "Short-video social app. Reels and stories over HLS with prefetching so playback starts instantly, FFmpeg compression, background uploads and in-app editing.",
    stack: "React Native, HLS, FFmpeg, Firebase",
  },
  {
    name: "MyDoormat",
    summary:
      "Tenant and landlord apps with three roles, Twilio chat, Branch.io invite links and monthly rent collected through Stripe.",
    stack: "React Native, Twilio, Stripe",
  },
  {
    name: "JOBR POS",
    summary:
      "Point-of-sale, customer and driver apps for retail and delivery, with live driver tracking and Stripe checkout.",
    stack: "React Native, Maps, Stripe",
  },
];

export const EXPERIENCE = [
  {
    period: "2024 – now",
    company: "iTechnolabs",
    note: "Cross-platform features in React Native and Expo, third-party SDKs, and the EAS release pipeline for iOS and Android. 99.9% crash-free across releases.",
  },
  {
    period: "2023 – 2024",
    company: "Asterism Advisory",
    note: "Freelance. Marketing site on Next.js and Sanity, with a rate-limited contact form on Resend.",
  },
  {
    period: "2023",
    company: "Veative Labs",
    note: "One-to-one and group video learning sessions with GetStream in a React Native EdTech app.",
  },
  {
    period: "2021 – 2022",
    company: "SheThink",
    note: "Client and in-house apps end to end, including two App Store and Google Play launches.",
  },
];

export const STACK =
  "React Native, Expo, EAS Build and Submit, custom native modules and config plugins, TypeScript, React, Next.js, Node.js, Tailwind CSS, REST, GraphQL, WebSockets, Firebase, Supabase, Convex, MongoDB, Stripe and RevenueCat.";

export const EDUCATION =
  "MCA (2019 – 2021) and BCA (2016 – 2019), Graphic Era University, Dehradun.";
