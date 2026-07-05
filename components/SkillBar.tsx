"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Skill } from "@/types";

export default function SkillBar({ name, level }: Skill) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref}>
      <div className="flex justify-between mb-1.5 text-sm font-medium">
        <span className="text-slate-700 dark:text-slate-200">{name}</span>
        <span className="text-primary-600 dark:text-primary-400">{level}%</span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-slate-200/70 dark:bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
          className="h-full rounded-full bg-gradient-to-r from-primary-600 to-sky-400"
        />
      </div>
    </div>
  );
}
