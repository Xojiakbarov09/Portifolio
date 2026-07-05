import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/lib/data";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="Learning Path"
          title="Education"
          subtitle="Self-driven learning milestones that shaped my technical foundation."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-14">
          {EDUCATION.map((item, i) => (
            <FadeIn key={item.id} delay={(i % 2) * 0.1}>
              <div className="glass-card p-6 h-full flex gap-4 hover:-translate-y-1 hover:shadow-glass-lg transition-all duration-300">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-600/10 dark:bg-primary-400/10">
                  <GraduationCap className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide">
                    {item.period}
                  </span>
                  <h3 className="font-semibold text-lg mt-0.5">{item.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                    {item.institution}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
