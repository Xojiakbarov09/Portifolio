"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FolderKanban, Download } from "lucide-react";
import { TYPING_WORDS } from "@/lib/data";
import { scrollToSection } from "@/lib/utils";
import RippleButton from "@/components/RippleButton";
import TypingEffect from "@/components/TypingEffect";
import { Github, Send, Linkedin, Instagram } from "lucide-react";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Xojiakbarov09",
    icon: Github,
  },
  {
    label: "Telegram",
    href: "https://t.me/xojiakbarov_103",
    icon: Send,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/xojiakbarov_103",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/1dnyrvc__",
    icon: Instagram,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-32 pb-20 overflow-hidden"
    >
      <div className="section-container grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center md:text-left order-2 md:order-1"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-400"
          >
            👋 Welcome to my portfolio
          </motion.p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-4">
            Hi, I&apos;m <span className="gradient-text">Abdulfotix</span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-semibold text-primary-600 dark:text-primary-400 mb-5 h-8">
            <TypingEffect words={TYPING_WORDS} />
          </h2>

          <p className="max-w-xl mx-auto md:mx-0 text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
            I build modern, responsive, and high-performance web applications
            using the latest technologies.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-8">
            <RippleButton onClick={() => scrollToSection("#projects")}>
              <FolderKanban className="h-4 w-4" />
              View Projects
            </RippleButton>
            <RippleButton
              variant="outline"
              href="/Abdulfotix-CV.pdf"
              as="a"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download className="h-4 w-4" />
              Download CV
            </RippleButton>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3">
            {socials.map((socials) => (
              <a
                key={socials.label}
                href={socials.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={socials.label}
                className="flex h-11 w-11 items-center justify-center rounded-full glass text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-1 transition-all duration-300"
              >
                <socials.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="order-1 md:order-2 flex justify-center"
        >
          <div className="relative animate-float">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary-600 to-sky-400 blur-2xl opacity-40 scale-90" />
            <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-full glass p-2">
              <div className="relative h-full w-full overflow-hidden rounded-full">
              <Image
  src="/images/profili.png"
  alt="Abdulfotix - Frontend Developer profile photo"
  fill
  priority
  sizes="(max-width: 640px) 256px, 320px"
  className="object-cover"
/>
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 rounded-full bg-primary-600 text-white text-xs font-semibold px-4 py-2 shadow-glass-lg">
              Available for work
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}