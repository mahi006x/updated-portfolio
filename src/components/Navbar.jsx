import { useEffect, useRef, useState } from "react";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { siteContent } from "../data/content";

export function Navbar({ theme, onToggleTheme, activeSection, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const el = progressRef.current;
      if (!el) return;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
      el.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const { identity, nav, assets } = siteContent;

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#17201B]/10 bg-paper/95 dark:border-[#EDF2EE]/10 dark:bg-night-bg/95">
      {/* Thin scroll progress indicator */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-forest transition-transform duration-75 dark:bg-night-accent"
        style={{ transform: "scaleX(0)" }}
      />

      <div className="mx-auto flex h-16 max-w-container items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg py-1 pr-2 text-ink dark:text-night-text"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-forest/20 bg-forest font-serif text-sm text-paper transition-transform duration-200 group-hover:scale-[1.03] dark:border-night-accent/30 dark:bg-night-surface dark:text-night-accent">
            {identity.monogram}
          </span>
          <span className="font-serif text-lg tracking-tight">
            {identity.displayName}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-forest-soft text-forest dark:bg-night-surface dark:text-night-accent"
                    : "text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-text"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#17201B]/15 bg-white/60 text-ink transition-colors hover:bg-forest-soft dark:border-[#EDF2EE]/15 dark:bg-night-surface dark:text-night-text dark:hover:bg-forest/40"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {assets.hasResume ? (
            <a
              href="/resume.pdf"
              download
              className="hidden items-center gap-1.5 rounded-lg bg-forest px-3.5 py-2 text-sm font-medium text-paper transition-colors hover:bg-forest-hover dark:bg-night-accent dark:text-night-bg dark:hover:bg-night-accent/90 sm:inline-flex"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden items-center gap-1.5 rounded-lg bg-forest px-3.5 py-2 text-sm font-medium text-paper transition-colors hover:bg-forest-hover dark:bg-night-accent dark:text-night-bg dark:hover:bg-night-accent/90 sm:inline-flex"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </button>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#17201B]/15 bg-white/60 text-ink dark:border-[#EDF2EE]/15 dark:bg-night-surface dark:text-night-text lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#17201B]/10 bg-paper px-5 pb-5 pt-3 dark:border-[#EDF2EE]/10 dark:bg-night-bg lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-forest-soft text-forest dark:bg-night-surface dark:text-night-accent"
                        : "text-ink-muted hover:bg-paper-muted hover:text-ink dark:text-night-muted dark:hover:bg-night-surface dark:hover:text-night-text"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              {assets.hasResume ? (
                <a
                  href="/resume.pdf"
                  download
                  onClick={handleNavClick}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-medium text-paper dark:bg-night-accent dark:text-night-bg"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    handleNavClick();
                    onOpenResume();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-medium text-paper dark:bg-night-accent dark:text-night-bg"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume</span>
                </button>
              )}
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
