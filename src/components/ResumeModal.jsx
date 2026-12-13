import { useEffect, useRef } from "react";
import { Printer, X } from "lucide-react";
import { siteContent } from "../data/content";

/**
 * Fallback modal shown when `public/resume.pdf` has not yet been placed in
 * `public/`. Prevents dead 404 links while offering a recruiter-scannable summary.
 */
export default function ResumeModal({ onClose }) {
  const closeButtonRef = useRef(null);
  const { identity, education, experience, skills, achievements } = siteContent;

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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1713]/65 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#17201B]/15 bg-paper p-6 shadow-2xl dark:border-[#EDF2EE]/15 dark:bg-night-surface sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#17201B]/10 pb-4 dark:border-[#EDF2EE]/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest dark:text-night-accent">
              Resume Summary
            </p>
            <h3
              id="resume-modal-title"
              className="mt-1 font-serif text-2xl text-ink dark:text-night-text"
            >
              {identity.fullName}
            </h3>
            <p className="mt-0.5 text-sm text-ink-muted dark:text-night-muted">
              {identity.role} · {identity.location}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close resume summary"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#17201B]/15 text-ink transition-colors hover:bg-paper-muted dark:border-[#EDF2EE]/15 dark:text-night-text dark:hover:bg-night-bg"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-forest/20 bg-forest-soft/70 p-3.5 text-xs leading-relaxed text-forest dark:border-night-accent/25 dark:bg-night-bg dark:text-night-accent">
          PDF file not yet added to <code>public/resume.pdf</code>. Once placed
          there, the Resume button will download the PDF directly.
        </div>

        <div className="mt-5 space-y-5 text-sm">
          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
              Education
            </h4>
            <p className="mt-1 font-medium text-ink dark:text-night-text">
              {education.degree} — {education.institution}, {education.location}
            </p>
            <p className="text-ink-muted dark:text-night-muted">
              {education.period} · CGPA {education.cgpa}
            </p>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
              Experience
            </h4>
            {experience.primary.map((item) => (
              <div key={item.id} className="mt-1.5">
                <p className="font-medium text-ink dark:text-night-text">
                  {item.role}, {item.organization} ({item.period})
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-ink-muted dark:text-night-muted">
                  {item.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
              Core Stack
            </h4>
            <div className="mt-1.5 space-y-1 text-ink-muted dark:text-night-muted">
              {skills.groups.map((g) => (
                <p key={g.title}>
                  <span className="font-medium text-ink dark:text-night-text">
                    {g.title}:
                  </span>{" "}
                  {g.items.join(", ")}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
              Highlights
            </h4>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-ink-muted dark:text-night-muted">
              {achievements.items.map((a) => (
                <li key={a.title}>
                  {a.title} ({a.issuer})
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#17201B]/10 pt-4 dark:border-[#EDF2EE]/10">
          <a
            href={`mailto:${identity.email}`}
            className="text-sm font-medium text-forest hover:underline dark:text-night-accent"
          >
            {identity.email}
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-forest-hover dark:bg-night-accent dark:text-night-bg"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print page</span>
          </button>
        </div>
      </div>
    </div>
  );
}
