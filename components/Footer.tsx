import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/data";
import { Github, Send, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200/60 dark:border-white/10 py-12">
      <div className="section-container flex flex-col items-center gap-8 text-center">
        <a href="#home" className="text-2xl font-bold gradient-text">
          Abdulfotix
        </a>

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
  <a href="https://github.com/Xojiakbarov09"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="GitHub"
  className="flex h-10 w-10 items-center justify-center rounded-full glass hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-1 transition-all duration-300"
>
  <Github className="h-4 w-4" />
</a>

<a
  href="https://t.me/xojiakbarov_103"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Telegram"
  className="flex h-10 w-10 items-center justify-center rounded-full glass hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-1 transition-all duration-300"
>
  <Send className="h-4 w-4" />
</a>

<a
  href="https://www.linkedin.com/in/xojiakbarov_103"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="LinkedIn"
  className="flex h-10 w-10 items-center justify-center rounded-full glass hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-1 transition-all duration-300"
>
  <Linkedin className="h-4 w-4" />
</a>

<a
  href="https://www.instagram.com/1dnyrvc__"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Instagram"
  className="flex h-10 w-10 items-center justify-center rounded-full glass hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-1 transition-all duration-300"
>
  <Instagram className="h-4 w-4" />
</a>
</div>

        <p className="text-sm text-slate-400 dark:text-slate-500">
          &copy; {year} Abdulfotix. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
