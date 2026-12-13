import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { siteContent } from "../data/content";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "./SocialIcons";

export function Hero({ onOpenResume }) {
  const { identity, hero, assets } = siteContent;

  return (
    <section
      id="top"
      className="border-b border-[#17201B]/10 pb-16 pt-12 dark:border-[#EDF2EE]/10 md:pb-24 md:pt-20"
    >
      <div className="mx-auto max-w-container px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial copy column */}
          <div className="min-w-0 lg:col-span-8">
            <div
              style={{ animationDelay: "0ms" }}
              className="hero-stagger mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-forest/15 bg-forest-soft/80 px-3.5 py-1.5 text-xs font-medium text-forest dark:border-night-accent/20 dark:bg-night-surface dark:text-night-accent"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-forest dark:bg-night-accent"
              />
              <span>{identity.role}</span>
              <span aria-hidden="true" className="text-gold">
                •
              </span>
              <span>Graduating May 2027</span>
            </div>

            <h1
              style={{ animationDelay: "40ms" }}
              className="hero-stagger font-serif text-4xl leading-[1.1] text-ink dark:text-night-text sm:text-5xl lg:text-[3.4rem]"
            >
              {hero.headline}
            </h1>

            <p
              style={{ animationDelay: "80ms" }}
              className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-ink-muted dark:text-night-muted sm:text-lg"
            >
              {hero.subline}
            </p>

            {/* Primary actions */}
            <div
              style={{ animationDelay: "120ms" }}
              className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-medium text-paper shadow-sm transition-all hover:-translate-y-0.5 hover:bg-forest-hover dark:bg-night-accent dark:text-night-bg dark:hover:bg-night-accent/90"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {assets.hasResume ? (
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-[#17201B]/20 bg-white/80 px-5 py-3 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-forest/40 hover:bg-forest-soft/50 dark:border-[#EDF2EE]/20 dark:bg-night-surface dark:text-night-text dark:hover:border-night-accent/40"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{hero.secondaryCta.label}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#17201B]/20 bg-white/80 px-5 py-3 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-forest/40 hover:bg-forest-soft/50 dark:border-[#EDF2EE]/20 dark:bg-night-surface dark:text-night-text dark:hover:border-night-accent/40"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{hero.secondaryCta.label}</span>
                </button>
              )}

              {/* Social links */}
              <div
                aria-label="Social links"
                className="flex items-center gap-2 sm:ml-2"
              >
                <a
                  href={identity.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#17201B]/15 bg-white/60 text-ink transition-colors hover:border-forest/40 hover:text-forest dark:border-[#EDF2EE]/15 dark:bg-night-surface dark:text-night-text dark:hover:border-night-accent/50 dark:hover:text-night-accent"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={identity.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#17201B]/15 bg-white/60 text-ink transition-colors hover:border-forest/40 hover:text-forest dark:border-[#EDF2EE]/15 dark:bg-night-surface dark:text-night-text dark:hover:border-night-accent/50 dark:hover:text-night-accent"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={identity.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#17201B]/15 bg-white/60 text-ink transition-colors hover:border-forest/40 hover:text-forest dark:border-[#EDF2EE]/15 dark:bg-night-surface dark:text-night-text dark:hover:border-night-accent/50 dark:hover:text-night-accent"
                >
                  <LeetCodeIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${identity.email}`}
                  aria-label="Send email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#17201B]/15 bg-white/60 text-ink transition-colors hover:border-forest/40 hover:text-forest dark:border-[#EDF2EE]/15 dark:bg-night-surface dark:text-night-text dark:hover:border-night-accent/50 dark:hover:text-night-accent"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Portrait / Designed MN Monogram */}
          <div
            style={{ animationDelay: "140ms" }}
            className="hero-stagger flex min-w-0 justify-start lg:col-span-4 lg:justify-end"
          >
            <div className="editorial-card relative w-full max-w-[300px] overflow-hidden p-4 shadow-sm">
              {assets.hasProfilePhoto ? (
                <div className="aspect-square overflow-hidden rounded-xl bg-forest-soft dark:bg-night-bg">
                  <img
                    src="/profile.jpg"
                    alt={`${identity.displayName} portrait`}
                    width="300"
                    height="300"
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  aria-label={`${identity.displayName} monogram`}
                  className="relative flex aspect-[4/4.2] flex-col justify-between overflow-hidden rounded-xl border border-forest/15 bg-forest p-6 text-paper dark:border-night-accent/20 dark:bg-[#13241B]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-gold/30"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full border border-paper/10"
                  />

                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-paper/75">
                    <span>Portfolio</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  </div>

                  <div className="my-auto py-4 text-center">
                    <span className="font-serif text-7xl tracking-tight text-paper dark:text-night-accent">
                      {identity.monogram}
                    </span>
                  </div>

                  <div className="border-t border-paper/15 pt-3">
                    <p className="text-xs font-medium text-paper">
                      {identity.displayName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-paper/75">
                      <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{identity.location}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stat strip */}
        <div
          style={{ animationDelay: "180ms" }}
          className="hero-stagger mt-12 grid grid-cols-1 divide-y divide-[#17201B]/10 rounded-2xl border border-[#17201B]/10 bg-white/80 dark:divide-[#EDF2EE]/10 dark:border-[#EDF2EE]/10 dark:bg-night-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-baseline justify-between gap-3 px-6 py-4 sm:block"
            >
              <p className="font-serif text-2xl text-forest dark:text-night-accent">
                {stat.value}
              </p>
              <p className="mt-0.5 text-sm text-ink-muted dark:text-night-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
