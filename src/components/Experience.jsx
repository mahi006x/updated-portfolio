import { Briefcase, GraduationCap } from "lucide-react";
import { siteContent } from "../data/content";
import { SectionHeader, SectionWrapper } from "./MotionPrimitives";

export function Experience() {
  const { experience } = siteContent;

  return (
    <SectionWrapper
      id="experience"
      className="border-t border-[#17201B]/10 dark:border-[#EDF2EE]/10"
    >
      <SectionHeader eyebrow={experience.eyebrow} heading={experience.heading} />

      <div className="space-y-10">
        {/* Timeline */}
        <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-[#17201B]/15 dark:before:bg-[#EDF2EE]/15">
          {experience.primary.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="editorial-card relative p-6 sm:p-8"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-paper bg-forest dark:border-night-bg dark:bg-night-accent"
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest dark:text-night-accent">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.organization}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl text-ink dark:text-night-text">
                    {item.role}
                  </h3>
                </div>

                <span className="rounded-full border border-[#17201B]/15 bg-paper px-3.5 py-1 text-xs font-medium text-ink-muted dark:border-[#EDF2EE]/15 dark:bg-night-bg dark:text-night-muted">
                  {item.period}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5">
                {item.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted dark:text-night-muted sm:text-[0.95rem]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Compact Other training list */}
        <div className="editorial-card p-6 sm:p-7">
          <div className="mb-4 flex items-center gap-2">
            <GraduationCap
              className="h-4 w-4 text-forest dark:text-night-accent"
              aria-hidden="true"
            />
            <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
              {experience.otherTrainingTitle}
            </h3>
          </div>

          <ul className="divide-y divide-[#17201B]/10 dark:divide-[#EDF2EE]/10">
            {experience.otherTraining.map((training) => (
              <li
                key={training.title}
                className="flex flex-col justify-between gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4"
              >
                <span className="text-sm font-medium text-ink dark:text-night-text">
                  {training.title}
                </span>
                <span className="text-xs font-medium text-ink-muted dark:text-night-muted">
                  {training.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
}
