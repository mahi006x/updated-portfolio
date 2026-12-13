import { siteContent } from "../data/content";

export function Footer() {
  const { footer, identity } = siteContent;

  return (
    <footer className="border-t border-[#17201B]/10 py-8 dark:border-[#EDF2EE]/10">
      <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-4 px-5 text-sm text-ink-muted dark:text-night-muted sm:flex-row sm:items-center sm:px-8">
        <p>
          © {footer.year} {footer.name} · {identity.fullName}
        </p>
        <div className="flex items-center gap-5">
          <a
            href={identity.links.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-forest dark:hover:text-night-accent"
          >
            mahi006x.github.io
          </a>
          <a
            href={identity.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-forest dark:hover:text-night-accent"
          >
            GitHub
          </a>
          <a
            href={identity.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-forest dark:hover:text-night-accent"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
