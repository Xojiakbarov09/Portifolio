import FadeIn from "@/components/FadeIn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <FadeIn className="mb-4">
      {eyebrow && (
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400 mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="section-heading">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && <p className="section-subheading">{subtitle}</p>}
    </FadeIn>
  );
}
