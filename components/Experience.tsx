import { EXPERIENCE } from "@/lib/data";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="My Journey"
          title="Experience"
          subtitle="How my path as a developer has unfolded so far."
        />

        <div className="relative mt-16 max-w-2xl mx-auto">
          <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-600 via-primary-400 to-transparent sm:-translate-x-1/2" />

          <div className="space-y-10">
            {EXPERIENCE.map((item, i) => (
              <FadeIn key={item.id} delay={i * 0.15}>
                <div
                  className={`relative flex items-start gap-6 sm:gap-0 ${
                    i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-5 sm:left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white shadow-glass-lg z-10">
                    <item.icon className="h-5 w-5" />
                  </div>

                  <div className="hidden sm:block sm:w-1/2" />

                  <div
                    className={`ml-16 sm:ml-0 sm:w-1/2 ${
                      i % 2 === 0 ? "sm:pl-10" : "sm:pr-10 sm:text-right"
                    }`}
                  >
                    <div className="glass-card p-6 hover:-translate-y-1 hover:shadow-glass-lg transition-all duration-300">
                      <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide">
                        {item.period}
                      </span>
                      <h3 className="font-semibold text-lg mt-1">{item.role}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                        {item.company}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
