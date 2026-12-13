import { siteContent } from "../data/content";
import { SectionHeader, SectionWrapper } from "./MotionPrimitives";

export function About() {
  const { about } = siteContent;

  return (
    <SectionWrapper id="about">
      <SectionHeader eyebrow={about.eyebrow} heading={about.heading} />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 space-y-4 lg:col-span-7">
          {about.paragraphs.map((text, index) => (
            <p
              key={index}
              className="text-base leading-[1.75] text-ink-muted dark:text-night-muted sm:text-[1.0625rem]"
            >
              {text}
            </p>
          ))}
        </div>

        <aside className="min-w-0 lg:col-span-5">
          <dl className="editorial-card divide-y divide-[#17201B]/10 p-6 dark:divide-[#EDF2EE]/10">
            {about.highlights.map((item) => (
              <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                <dt className="text-xs font-medium uppercase tracking-wider text-ink-muted dark:text-night-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink dark:text-night-text">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </SectionWrapper>
  );
}
