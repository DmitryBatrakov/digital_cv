// The projects of the portfolio, in the order they are shown. Only what is not text lives here — links, stack,
// screenshots, colours; every word about a project is in the catalogues (messages/<language>.json → project.<id>).
// Statuses: a project with a public site shows the link, the rest show a status instead (decided by Dima on 21.12.2026).

export type ProjectId = "pinyup" | "galley" | "banka" | "kineo" | "lumi";
export type ProjectStatus = "inDevelopment" | "privateBeta" | "internalTool";

export type Project = {
  id: ProjectId;
  name: string;
  site: { href: string; label: string } | null;
  status: ProjectStatus | null;
  // A mobile-only product shows phone screens everywhere; the rest show a desktop screenshot on desktop.
  mobileOnly: boolean;
  // Whether the product has a phone version: its page on a phone shows phone screens, otherwise desktop ones.
  hasMobile: boolean;
  // How many screenshots of each kind the project has (placeholders for now). A desktop shows the phone screens of a
  // mobile-only project side by side and the desktop screens of the others one at a time, to swipe through.
  shots: { desktop: number; phone: number };
  // Which kinds already have real screenshots, at public/shots/<id>/<kind>-<n>.png (taken from the product on demo
  // data); the rest show placeholders.
  pictures: { desktop: boolean; phone: boolean };
  // The screens a phone shows, in order, when they are not simply the phone screens: a product with pages not built
  // for a phone shows those as its desktop screens among the phone ones.
  phoneGallery?: readonly { kind: "phone" | "desktop"; n: number }[];
  // The product's logo (its app icon), at public/logos/<id>.svg once it is there; a placeholder until then.
  logo: boolean;
  stack: readonly string[];
  // The project's own colour in the dark theme (its brand colour, adjusted for a dark ground).
  accent: string;
  // A warm accent turns brown when mixed into a dark ground: such a project keeps a neutral frame behind its logo.
  neutralFrame: boolean;
  // The light theme: the card ground, the screenshot ground, the ink on them and the list marker.
  light: { tint: string; shot: string; ink: string; dot: string };
};

export const PROJECTS: readonly Project[] = [
  {
    id: "pinyup",
    name: "Pinyup",
    site: { href: "https://pinyup.com", label: "pinyup.com" },
    status: null,
    mobileOnly: true,
    hasMobile: true,
    shots: { desktop: 0, phone: 4 },
    pictures: { desktop: false, phone: true },
    logo: true,
    stack: ["Next.js", "TypeScript", "Supabase", "PostGIS", "Realtime", "MapLibre", "Telegram Bot API", "Web Push", "Upstash Redis", "Cloudflare", "AWS Rekognition", "Vercel"],
    accent: "#5C8FE8",
    neutralFrame: false,
    light: { tint: "#FFE1D6", shot: "#FFF3EE", ink: "#5C3A2E", dot: "#F08A66" },
  },
  {
    id: "galley",
    name: "Galley",
    site: null,
    status: "internalTool",
    mobileOnly: false,
    hasMobile: false,
    shots: { desktop: 3, phone: 0 },
    pictures: { desktop: false, phone: false },
    logo: false,
    stack: ["Next.js", "TypeScript", "Claude API", "Vercel AI Gateway", "Supabase", "Satori", "sharp", "Buffer API", "Upstash Redis", "Vercel"],
    accent: "#3CCFC0",
    neutralFrame: false,
    light: { tint: "#DDE5FF", shot: "#EEF2FF", ink: "#2C3766", dot: "#6E86F0" },
  },
  {
    id: "banka",
    name: "Banka",
    site: { href: "https://banka-budget.com", label: "banka-budget.com" },
    status: null,
    mobileOnly: true,
    hasMobile: true,
    shots: { desktop: 0, phone: 3 },
    pictures: { desktop: false, phone: true },
    logo: true,
    stack: ["Next.js", "TypeScript", "Tailwind", "TanStack Query", "Supabase", "Upstash Redis", "Resend", "Cloudflare Turnstile", "Vercel"],
    accent: "#3DAE72",
    neutralFrame: false,
    light: { tint: "#D6F0E0", shot: "#EDF9F1", ink: "#1F4A32", dot: "#4CB37A" },
  },
  {
    id: "kineo",
    name: "Kineo",
    site: null,
    status: "privateBeta",
    mobileOnly: false,
    hasMobile: true,
    shots: { desktop: 8, phone: 8 },
    pictures: { desktop: true, phone: true },
    logo: true,
    stack: ["Next.js", "TypeScript", "next-intl", "Firebase", "Cloudflare R2", "Upstash Redis", "Google Maps Platform", "Twilio", "Resend", "Docker", "Vitest", "Playwright"],
    accent: "#F2B53A",
    neutralFrame: true,
    light: { tint: "#FFEDC7", shot: "#FFF6E2", ink: "#5A4313", dot: "#E0A23A" },
  },
  {
    id: "lumi",
    name: "Lumi",
    site: null,
    status: "inDevelopment",
    mobileOnly: false,
    hasMobile: true,
    shots: { desktop: 12, phone: 9 },
    pictures: { desktop: true, phone: true },
    // The specialist's calendar has no phone layout yet: its month, week and day come as desktop screens.
    phoneGallery: [
      ...[1, 2, 3, 4, 5, 6, 7].map((n) => ({ kind: "phone" as const, n })),
      ...[8, 9, 10].map((n) => ({ kind: "desktop" as const, n })),
      ...[8, 9].map((n) => ({ kind: "phone" as const, n })),
    ],
    logo: true,
    stack: ["Next.js", "TypeScript", "TanStack Query", "Jotai", "Firebase", "Upstash Redis", "Cloudflare R2", "Cloudflare Turnstile", "Resend", "Vercel"],
    accent: "#F086AA",
    neutralFrame: false,
    light: { tint: "#E9E0FF", shot: "#F4EFFF", ink: "#3E2F6B", dot: "#9B7BE6" },
  },
];

export function projectById(id: string): Project | null {
  return PROJECTS.find((project) => project.id === id) ?? null;
}

// The project after this one on its page; the last one leads back to the first.
export function nextProject(id: ProjectId): Project {
  const index = PROJECTS.findIndex((project) => project.id === id);
  return PROJECTS[(index + 1) % PROJECTS.length];
}
