import { useEffect, useRef } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowDown, ArrowRight, ExternalLink, X } from "lucide-react";
import { GitHubIcon } from "./SocialIcons";

export default function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1713]/65 p-4 backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#17201B]/15 bg-paper p-6 shadow-2xl dark:border-[#EDF2EE]/15 dark:bg-night-surface sm:p-8"
        >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex rounded-full border border-forest/20 bg-forest-soft px-3 py-1 text-xs font-medium text-forest dark:border-night-accent/25 dark:bg-night-bg dark:text-night-accent">
              {project.badge}
            </span>
            <h3
              id="project-modal-title"
              className="mt-3 font-serif text-2xl text-ink dark:text-night-text sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#17201B]/15 text-ink transition-colors hover:bg-paper-muted dark:border-[#EDF2EE]/15 dark:text-night-text dark:hover:bg-night-bg"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-muted dark:text-night-muted">
          {project.built}
        </p>

        {/* Key highlights */}
        <div className="mt-6">
          <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
            Key capabilities
          </h4>
          <ul className="mt-2.5 space-y-2">
            {project.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm text-ink dark:text-night-text"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Simple Architecture Diagram */}
        {project.architecture && (
          <div className="mt-7 rounded-xl border border-[#17201B]/10 bg-paper-muted/70 p-4 dark:border-[#EDF2EE]/10 dark:bg-night-bg/80 sm:p-5">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
              Architecture overview
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted dark:text-night-muted">
              {project.architecture.summary}
            </p>

            <div className="mt-4 flex flex-col items-stretch gap-2 md:flex-row md:items-center">
              {project.architecture.layers.map((layer, idx) => (
                <div key={layer.name} className="contents">
                  <div className="flex-1 rounded-xl border border-[#17201B]/15 bg-white/90 p-3.5 dark:border-[#EDF2EE]/15 dark:bg-night-surface">
                    <p className="text-xs font-semibold text-forest dark:text-night-accent">
                      {layer.name}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {layer.items.map((item) => (
                        <li
                          key={item}
                          className="text-xs leading-snug text-ink-muted dark:text-night-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {idx < project.architecture.layers.length - 1 && (
                    <div className="flex items-center justify-center text-forest dark:text-night-accent">
                      <ArrowDown
                        className="h-4 w-4 md:hidden"
                        aria-hidden="true"
                      />
                      <ArrowRight
                        className="hidden h-4 w-4 md:block"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Links */}
        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-[#17201B]/10 pt-5 dark:border-[#EDF2EE]/10">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-forest-hover dark:bg-night-accent dark:text-night-bg"
              >
                <span>Open live deployment</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#17201B]/15 px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-paper-muted dark:border-[#EDF2EE]/15 dark:text-night-text dark:hover:bg-night-bg"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>View source on GitHub</span>
              </a>
            )}
          </div>
        )}
        </motion.div>
      </motion.div>
    </MotionConfig>
  );
}
