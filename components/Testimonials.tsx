"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import SectionHeading from "@/components/SectionHeading";
import FadeIn from "@/components/FadeIn";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (newIndex: number) => {
    setDirection(newIndex > index ? 1 : -1);
    setIndex((newIndex + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[index];

  return (
    <section id="testimonials" className="py-24 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Clients Say"
          subtitle="Feedback from people I've had the pleasure of working with."
        />

        <FadeIn className="relative max-w-2xl mx-auto mt-14">
          <div className="glass-card p-8 sm:p-10 min-h-[280px] flex flex-col justify-center overflow-hidden">
            <Quote className="h-9 w-9 text-primary-600/30 dark:text-primary-400/30 mb-4" />
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 40 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <p className="text-slate-700 dark:text-slate-200 text-lg leading-relaxed mb-6">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden shrink-0 ring-2 ring-primary-600/30">
                    <Image
                      src={current.avatar}
                      alt={current.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">{current.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {current.role}
                    </p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < current.rating
                            ? "fill-primary-500 text-primary-500"
                            : "text-slate-300 dark:text-slate-600"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={() => goTo(index - 1)}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full glass hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-6 bg-primary-600"
                      : "w-2.5 bg-slate-300 dark:bg-slate-600"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => goTo(index + 1)}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full glass hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
