export const profile = {
  name: "Nandani Gupta",
  title: "Visual Designer, Video Editor & Creative Developer",
  location: "Kanpur, India",
  email: "nandanigupta2k6@gmail.com",
  linkedin: "https://www.linkedin.com/in/nandani-2k6",
  education: "B.Tech in Computer Science & AI, PSIT Kanpur (May 2027)",
  intro:
    "I design, edit and build digital things, from social creatives and product videos to full websites.",
};

export const experience = {
  role: "Freelance Video Editor & Visual Designer",
  platform: "Upwork",
  stat: "500+ videos edited",
  tools: ["CapCut PC", "Figma", "Canva Pro", "PhotoRoom AI"],
};

export const skills = {
  design: ["Figma", "Canva Pro", "PhotoRoom AI", "CapCut PC"],
  development: [
    "Next.js",
    "React",
    "Tailwind CSS",
    "Framer Motion",
    "Firebase Firestore",
  ],
  languages: ["Python", "JavaScript", "C/C++", "HTML5", "CSS3", "SQL"],
};

export type Project = {
  slug: string;
  name: string;
  url: string;
  description: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    slug: "awaaz",
    name: "AWAAZ",
    url: "https://your-awaaz.vercel.app/",
    description:
      "Anonymous student grievance redressal web app with role-based dashboards and real-time Firestore tracking.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Firebase"],
  },
  {
    slug: "live-invite-royal",
    name: "The Live Invite: Royal Suite",
    url: "https://yashu-anirudh-wedding.vercel.app/",
    description:
      "Bespoke cultural digital wedding invitation with scroll-choreographed Framer Motion reveals for mobile sharing.",
    tech: ["Next.js", "Framer Motion", "Mobile 9:16"],
  },
  {
    slug: "live-invite-floral",
    name: "The Live Invite: Floral Edition",
    url: "https://christian-wedding-invite.vercel.app/",
    description:
      "Minimalist high-fashion digital wedding suite with fine-art serif typography and botanical micro-interactions.",
    tech: ["Next.js", "Framer Motion", "Figma"],
  },
];

export const tracks = [
  {
    code: "V1",
    name: "Social",
    clips: [
      { label: "Posts", w: 2 },
      { label: "Carousels", w: 3 },
      { label: "Stories", w: 2 },
      { label: "Reel covers", w: 3 },
      { label: "Banners", w: 2 },
    ],
  },
  {
    code: "V2",
    name: "E-commerce",
    clips: [
      { label: "Product images", w: 3 },
      { label: "Offer banners", w: 3 },
      { label: "Infographics", w: 2 },
      { label: "Comparison charts", w: 3 },
    ],
  },
  {
    code: "V3",
    name: "Branding",
    clips: [
      { label: "Brand consistency", w: 3 },
      { label: "Brochures", w: 2 },
      { label: "Flyers", w: 2 },
      { label: "Posters & standees", w: 3 },
    ],
  },
  {
    code: "V4",
    name: "Motion",
    clips: [
      { label: "Short-form edits", w: 4 },
      { label: "Typography", w: 2 },
      { label: "Transitions", w: 2 },
      { label: "Basic motion graphics", w: 3 },
    ],
  },
  {
    code: "V5",
    name: "Decks",
    clips: [
      { label: "Pitch decks", w: 3 },
      { label: "Company profiles", w: 3 },
      { label: "Proposals", w: 2 },
    ],
  },
  {
    code: "V6",
    name: "Web",
    clips: [
      { label: "Landing page graphics", w: 3 },
      { label: "Next.js builds", w: 3 },
      { label: "Micro-interactions", w: 3 },
      { label: "Email & WhatsApp creatives", w: 3 },
    ],
  },
];