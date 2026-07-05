import { SKILL_CATEGORIES } from "@/lib/data";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";
import SkillBar from "@/components/SkillBar";

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="My Toolbox"
          title="Skills & Technologies"
          subtitle="Technologies and tools I use to bring ideas to life."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {SKILL_CATEGORIES.map((cat, i) => (
            <FadeIn key={cat.category} delay={(i % 3) * 0.1}>
              <div className="glass-card p-6 h-full hover:-translate-y-1 hover:shadow-glass-lg transition-all duration-300">
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600/10 dark:bg-primary-400/10">
                    <cat.icon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="font-semibold text-lg">{cat.category}</h3>
                </div>
                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <SkillBar key={skill.name} {...skill} />
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
