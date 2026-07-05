import { PROJECTS } from "@/lib/data";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="Portfolio"
          title="Featured Projects"
          subtitle="A selection of projects I've built while learning and freelancing."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-14">
          {PROJECTS.map((project, i) => (
            <FadeIn key={project.id} delay={(i % 3) * 0.1}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
