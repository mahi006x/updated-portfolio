import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { siteContent } from "../data/content";
import { SectionHeader, SectionWrapper } from "./MotionPrimitives";
import { ProjectCover } from "./ProjectCover";
import { GitHubIcon } from "./SocialIcons";

export function Projects({ onSelectProject }) {
  const { projects } = siteContent;

  return (
    <SectionWrapper
      id="projects"
      className="border-t border-[#17201B]/10 dark:border-[#EDF2EE]/10"
    >
      <SectionHeader eyebrow={projects.eyebrow} heading={projects.heading} />

      {/* Featured alternating cards */}
      <div className="space-y-10">
        {projects.featured.map((project, index) => {
          const isReversed = index % 2 === 1;
          return (
            <article
              key={project.slug}
              className="editorial-card group overflow-hidden p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div
                  className={`min-w-0 lg:col-span-5 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <ProjectCover project={project} />
                </div>

                <div
                  className={`min-w-0 space-y-5 lg:col-span-7 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center rounded-full border border-forest/20 bg-forest-soft px-3 py-1 text-xs font-medium text-forest dark:border-night-accent/25 dark:bg-night-bg dark:text-night-accent">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-ink dark:text-night-text sm:text-3xl">
                    {project.title}
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-forest dark:text-night-accent">
                        Problem
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted dark:text-night-muted">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-forest dark:text-night-accent">
                        What I built
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted dark:text-night-muted">
                        {project.built}
                      </p>
                    </div>
                  </div>

                  {/* Tech chips */}
                  <ul
                    aria-label={`${project.title} technologies`}
                    className="flex flex-wrap gap-2"
                  >
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[#17201B]/10 bg-paper px-2.5 py-1 text-xs font-medium text-ink dark:border-[#EDF2EE]/10 dark:bg-night-bg dark:text-night-text"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-forest-hover dark:bg-night-accent dark:text-night-bg dark:hover:bg-night-accent/90"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#17201B]/15 bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-forest/40 hover:bg-forest-soft/50 dark:border-[#EDF2EE]/15 dark:bg-night-bg dark:text-night-text dark:hover:border-night-accent/40"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#17201B]/15 bg-transparent px-4 py-2 text-sm font-medium text-forest transition-colors hover:bg-forest-soft/60 dark:border-[#EDF2EE]/15 dark:text-night-accent dark:hover:bg-night-bg"
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* More work grid */}
      <div className="mt-14">
        <h3 className="mb-6 font-serif text-2xl text-ink dark:text-night-text">
          {projects.moreWorkTitle}
        </h3>

        <div className="grid gap-5 sm:grid-cols-2">
          {projects.moreWork.map((item) => (
            <article
              key={item.slug}
              className="editorial-card flex flex-col justify-between p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="font-serif text-xl text-ink dark:text-night-text">
                    {item.title}
                  </h4>
                  {item.tag && (
                    <span className="rounded-full border border-[#17201B]/15 bg-paper px-2.5 py-0.5 text-[11px] font-medium text-ink-muted dark:border-[#EDF2EE]/15 dark:bg-night-bg dark:text-night-muted">
                      {item.tag}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted dark:text-night-muted">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#17201B]/10 pt-4 dark:border-[#EDF2EE]/10">
                <ul className="flex flex-wrap gap-1.5">
                  {item.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-forest-soft/70 px-2.5 py-0.5 text-xs font-medium text-forest dark:bg-night-bg dark:text-night-accent"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {item.href && (
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:underline dark:text-night-accent"
                  >
                    <span>{item.hrefLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
