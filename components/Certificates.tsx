import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { CERTIFICATES } from "@/lib/data";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="Recognition"
          title="Certificates"
          subtitle="Courses and certifications I've completed along the way."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-14">
          {CERTIFICATES.map((cert, i) => (
            <FadeIn key={cert.id} delay={(i % 3) * 0.1}>
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group block overflow-hidden h-full hover:-translate-y-1 hover:shadow-glass-lg transition-all duration-300"
              >
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <Award className="h-5 w-5 text-primary-600 dark:text-primary-400 mt-0.5 shrink-0" />
                    <h3 className="font-semibold leading-snug">{cert.title}</h3>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {cert.issuer} &middot; {cert.date}
                  </p>
                  <span className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-primary-600 dark:text-primary-400">
                    View credential <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
