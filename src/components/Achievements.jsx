import { Award, ExternalLink } from "lucide-react";
import { siteContent } from "../data/content";
import { SectionHeader, SectionWrapper } from "./MotionPrimitives";

export function Achievements() {
  const { achievements } = siteContent;

  return (
    <SectionWrapper
      id="achievements"
      className="border-t border-[#17201B]/10 dark:border-[#EDF2EE]/10"
    >
      <SectionHeader
        eyebrow={achievements.eyebrow}
        heading={achievements.heading}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.items.map((item) => (
          <div
            key={item.title}
            className="editorial-card flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
                  {item.kind}
                </span>
                <Award
                  className="h-4 w-4 text-gold"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-3 font-serif text-xl text-ink dark:text-night-text">
                {item.title}
              </h3>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#17201B]/10 pt-3.5 text-xs dark:border-[#EDF2EE]/10">
              <span className="font-medium text-ink-muted dark:text-night-muted">
                {item.issuer}
              </span>

              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-forest hover:underline dark:text-night-accent"
                >
                  <span>{item.urlLabel}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
