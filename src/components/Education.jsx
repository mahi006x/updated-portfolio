import { GraduationCap, MapPin } from "lucide-react";
import { siteContent } from "../data/content";
import { SectionHeader, SectionWrapper } from "./MotionPrimitives";

export function Education() {
  const { education } = siteContent;

  return (
    <SectionWrapper
      id="education"
      className="border-t border-[#17201B]/10 dark:border-[#EDF2EE]/10"
    >
      <SectionHeader eyebrow={education.eyebrow} heading="Academic foundation." />

      <div className="editorial-card flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest dark:text-night-accent">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>{education.period}</span>
          </div>
          <h3 className="font-serif text-2xl text-ink dark:text-night-text">
            {education.degree}
          </h3>
          <p className="flex flex-wrap items-center gap-2 text-sm text-ink-muted dark:text-night-muted">
            <span>{education.institution}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {education.location}
            </span>
          </p>
        </div>

        <div className="shrink-0 rounded-xl border border-forest/20 bg-forest-soft/80 px-6 py-4 text-left dark:border-night-accent/25 dark:bg-night-bg sm:text-right">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest dark:text-night-accent">
            CGPA
          </p>
          <p className="mt-0.5 font-serif text-3xl text-ink dark:text-night-text">
            {education.cgpa}
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
