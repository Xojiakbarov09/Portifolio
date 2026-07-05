# Abdulfotix — Personal Portfolio

A modern, responsive personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- ⚡ Next.js 14 App Router + TypeScript
- 🎨 Glassmorphism design, blue (#2563EB) & white theme
- 🌗 Dark / Light mode (via `next-themes`)
- 📱 Fully responsive, mobile-first layout
- 🧭 Fixed navbar with active-section highlight & mobile hamburger menu
- 🖱️ Typing effect, cursor glow, animated background blobs
- 📊 Animated skill progress bars & animated stat counters
- 🗂️ Project cards with hover animation, live demo & GitHub links
- 🕒 Animated vertical experience timeline
- 🎓 Education & certificates sections
- 💬 Testimonials slider
- ✉️ Contact form (Name, Email, Message) + Telegram/Email/Location quick links
- 🔝 Scroll progress bar & scroll-to-top button
- 🔍 SEO optimized: metadata, Open Graph, Twitter cards, `sitemap.xml`, `robots.txt`, manifest
- ♿ Accessible: keyboard focus states, aria-labels, `prefers-reduced-motion` support

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx        # Root layout, SEO metadata, providers
│   ├── page.tsx          # Home page — assembles all sections
│   ├── loading.tsx       # Global loading animation
│   ├── not-found.tsx     # Custom 404 page
│   ├── globals.css       # Tailwind layers + glassmorphism utilities
│   ├── sitemap.ts        # Dynamic sitemap
│   ├── robots.ts         # Dynamic robots.txt
│   └── manifest.ts       # Web app manifest
├── components/           # All reusable UI + section components
├── lib/
│   ├── data.ts            # Dummy content (nav, projects, skills, etc.)
│   └── utils.ts           # Helper functions (cn, scrollToSection)
├── types/
│   └── index.ts            # Shared TypeScript types
├── public/                # Static assets (CV, images, favicon)
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

## Customize

- Update personal info, links, and dummy content in `lib/data.ts`.
- Replace `public/Abdulfotix-CV.pdf` with your real resume.
- Replace the Unsplash profile photo in `components/Hero.tsx` with your own image (place it in `public/` and update the `src`).
- Add a real `og-image.png` (1200×630) and `favicon.ico` to `public/`.
- Wire up `components/Contact.tsx` to a real email service (e.g. Resend, EmailJS, or an API route) — it currently simulates submission.

## Tech Stack

| Purpose        | Library              |
| -------------- | -------------------- |
| Framework      | Next.js 14 (App Router) |
| Language       | TypeScript            |
| Styling        | Tailwind CSS          |
| Animation      | Framer Motion         |
| Icons          | Lucide React          |
| Theme          | next-themes           |

## Build for Production

```bash
npm run build
npm run start
```

## License

Free to use and modify for your own portfolio.
