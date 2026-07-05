import {
  Github,
  Linkedin,
  Mail,
  Send,
  FolderKanban,
  Briefcase,
  Cpu,
  Users,
  Code2,
  Palette,
  Braces,
  Boxes,
  GraduationCap,
  Layers,
  Server,
  Database,
  Wrench,
  Rocket,
  Building2,
} from "lucide-react";
import {
  NavLink,
  SocialLink,
  Stat,
  Interest,
  SkillCategory,
  Project,
  ExperienceItem,
  EducationItem,
  Certificate,
  Testimonial,
} from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/abdulfotix", icon: Github },
  { label: "Telegram", href: "https://t.me/abdulfotix", icon: Send },
  { label: "LinkedIn", href: "https://linkedin.com/in/abdulfotix", icon: Linkedin },
  { label: "Email", href: "mailto:abdulfotix@example.com", icon: Mail },
];

export const TYPING_WORDS: string[] = [
  "Frontend Developer",
  "React Enthusiast",
  "Next.js Developer",
  "UI/UX Lover",
];

export const STATS: Stat[] = [
  { label: "Projects", value: 25, suffix: "+", icon: FolderKanban },
  { label: "Experience", value: 2, suffix: "+ yrs", icon: Briefcase },
  { label: "Technologies", value: 15, suffix: "+", icon: Cpu },
  { label: "Clients", value: 10, suffix: "+", icon: Users },
];

export const INTERESTS: Interest[] = [
  { label: "Frontend Development", icon: Code2 },
  { label: "UI/UX", icon: Palette },
  { label: "JavaScript", icon: Braces },
  { label: "React", icon: Boxes },
  { label: "Next.js", icon: Rocket },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    icon: Braces,
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "TypeScript", level: 80 },
    ],
  },
  {
    category: "Frameworks",
    icon: Boxes,
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 85 },
    ],
  },
  {
    category: "Styling",
    icon: Palette,
    skills: [{ name: "Tailwind CSS", level: 92 }],
  },
  {
    category: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js", level: 75 },
      { name: "Express", level: 72 },
    ],
  },
  {
    category: "Database",
    icon: Database,
    skills: [{ name: "MongoDB", level: 70 }],
  },
  {
    category: "Tools",
    icon: Wrench,
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 88 },
      { name: "Figma", level: 78 },
      { name: "VS Code", level: 95 },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    description:
      "A modern, responsive personal portfolio built with Next.js, Tailwind CSS and Framer Motion, featuring glassmorphism design and dark mode.",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    demoUrl: "https://abdulfotix.dev",
    githubUrl: "https://github.com/abdulfotix/portfolio",
    featured: true,
  },
  {
    id: "mafia-telegram-bot",
    title: "Mafia Telegram Bot",
    description:
      "A multiplayer Mafia game bot for Telegram with role management, night/day cycles, and real-time group interactions.",
    image:
      "https://images.unsplash.com/photo-1611262588024-d12430b98920?q=80&w=1200&auto=format&fit=crop",
    tech: ["Node.js", "Telegraf", "MongoDB"],
    demoUrl: "https://t.me/mafia_abdulfotix_bot",
    githubUrl: "https://github.com/abdulfotix/mafia-bot",
  },
  {
    id: "dashboard-crud-app",
    title: "Dashboard CRUD App",
    description:
      "An admin dashboard with full CRUD operations, authentication, charts, and a clean, responsive data table interface.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    tech: ["React", "Express", "MongoDB", "Tailwind CSS"],
    demoUrl: "https://dashboard-demo.abdulfotix.dev",
    githubUrl: "https://github.com/abdulfotix/dashboard-crud",
  },
  {
    id: "weather-app",
    title: "Weather App",
    description:
      "A sleek weather application showing real-time forecasts, animated weather icons, and location-based search.",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop",
    tech: ["React", "JavaScript", "OpenWeather API"],
    demoUrl: "https://weather-demo.abdulfotix.dev",
    githubUrl: "https://github.com/abdulfotix/weather-app",
  },
  {
    id: "ecommerce-ui",
    title: "E-commerce UI",
    description:
      "A pixel-perfect e-commerce storefront UI with product listings, cart, filters, and smooth checkout flow.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    demoUrl: "https://ecommerce-demo.abdulfotix.dev",
    githubUrl: "https://github.com/abdulfotix/ecommerce-ui",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Frontend Developer",
    company: "Freelance",
    period: "2024 — Present",
    description:
      "Building responsive web applications and landing pages for clients using React, Next.js, and Tailwind CSS.",
    icon: Rocket,
  },
  {
    id: "exp-2",
    role: "Junior Frontend Developer",
    company: "Local Startup",
    period: "2023 — 2024",
    description:
      "Collaborated with a small team to develop and maintain internal dashboards and customer-facing web apps.",
    icon: Building2,
  },
  {
    id: "exp-3",
    role: "Started Learning Web Development",
    company: "Self-taught",
    period: "2022 — 2023",
    description:
      "Began the journey into web development, learning HTML, CSS, JavaScript, and modern frontend frameworks.",
    icon: GraduationCap,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-1",
    title: "Frontend Development",
    institution: "Self-paced / Online Courses",
    period: "2022 — 2023",
    description: "Core fundamentals of HTML, CSS, and responsive web design.",
  },
  {
    id: "edu-2",
    title: "JavaScript",
    institution: "Self-paced / Online Courses",
    period: "2023",
    description: "Deep dive into modern JavaScript (ES6+), DOM, and async programming.",
  },
  {
    id: "edu-3",
    title: "React & Next.js",
    institution: "Self-paced / Online Courses",
    period: "2023 — 2024",
    description: "Component-driven development, hooks, routing, and the Next.js App Router.",
  },
  {
    id: "edu-4",
    title: "Node.js",
    institution: "Self-paced / Online Courses",
    period: "2024",
    description: "Backend fundamentals, REST APIs, and working with databases like MongoDB.",
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "2023",
    image:
      "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=800&auto=format&fit=crop",
    credentialUrl: "#",
  },
  {
    id: "cert-2",
    title: "React - The Complete Guide",
    issuer: "Udemy",
    date: "2023",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop",
    credentialUrl: "#",
  },
  {
    id: "cert-3",
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2022",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=800&auto=format&fit=crop",
    credentialUrl: "#",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Javlon Rustamov",
    role: "Startup Founder",
    avatar: "https://i.pravatar.cc/150?img=12",
    quote:
      "Abdulfotix delivered our landing page ahead of schedule with pixel-perfect design and smooth animations. Highly recommended!",
    rating: 5,
  },
  {
    id: "t-2",
    name: "Malika Yusupova",
    role: "Product Manager",
    avatar: "https://i.pravatar.cc/150?img=32",
    quote:
      "Great communication and clean code. Our dashboard app works flawlessly across all devices thanks to his attention to detail.",
    rating: 5,
  },
  {
    id: "t-3",
    name: "Sardor Aliyev",
    role: "Small Business Owner",
    avatar: "https://i.pravatar.cc/150?img=51",
    quote:
      "Very professional and easy to work with. He turned our vague ideas into a beautiful, functional website.",
    rating: 4,
  },
];
