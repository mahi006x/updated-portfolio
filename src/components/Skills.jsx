import { siteContent } from "../data/content";
import { SectionHeader, SectionWrapper } from "./MotionPrimitives";

export function Skills() {
  const { skills } = siteContent;

  return (
    <SectionWrapper
      id="skills"
      className="border-t border-[#17201B]/10 dark:border-[#EDF2EE]/10"
    >
      <SectionHeader eyebrow={skills.eyebrow} heading={skills.heading} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.groups.map((group) => (
          <div
            key={group.title}
            className="editorial-card flex flex-col justify-between p-6"
          >
            <div>
              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-[#17201B]/10 bg-paper px-3 py-1.5 text-sm font-medium text-ink dark:border-[#EDF2EE]/10 dark:bg-night-bg dark:text-night-text"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
