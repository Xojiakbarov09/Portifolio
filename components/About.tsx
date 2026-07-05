import { STATS, INTERESTS } from "@/lib/data";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";
import Counter from "@/components/Counter";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Get to know me"
          subtitle="A quick look at who I am, what drives me, and where my focus lies."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mt-14">
          <FadeIn className="lg:col-span-3">
            <div className="glass-card p-8 h-full">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                I&apos;m Abdulfotix, a passionate Frontend Developer with over
                two years of hands-on learning and building. My journey
                started with curiosity about how websites work, and it has
                grown into a genuine love for crafting clean, responsive, and
                user-friendly interfaces.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                I enjoy turning complex problems into simple, elegant
                solutions using modern tools like React and Next.js. I&apos;m
                always learning, always building, and always looking for the
                next challenge to grow as a developer.
              </p>

              <h3 className="font-semibold mb-3 text-slate-800 dark:text-slate-100">
                What I&apos;m into
              </h3>
              <div className="flex flex-wrap gap-3">
                {INTERESTS.map((interest) => (
                  <span
                    key={interest.label}
                    className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-primary-700 dark:text-primary-300"
                  >
                    <interest.icon className="h-4 w-4" />
                    {interest.label}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          <div className="lg:col-span-2 grid grid-cols-2 gap-5">
            {STATS.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="glass-card p-6 h-full flex flex-col items-center justify-center text-center hover:-translate-y-1 hover:shadow-glass-lg transition-all duration-300">
                  <stat.icon className="h-7 w-7 text-primary-600 dark:text-primary-400 mb-3" />
                  <p className="text-3xl font-bold gradient-text">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {stat.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
