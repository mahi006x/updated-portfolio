import { siteContent } from "../data/content";

/**
 * Displays a project screenshot from `public/projects/` when present, or a
 * crisp, custom editorial SVG/CSS cover tailored to each featured project.
 */
export function ProjectCover({ project }) {
  const imageSrc = siteContent.assets.projectImages?.[project.slug];

  if (imageSrc) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#17201B]/10 bg-paper-muted dark:border-[#EDF2EE]/10 dark:bg-night-bg">
        <img
          src={imageSrc}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative min-h-[220px] w-full overflow-hidden rounded-xl border border-[#17201B]/10 bg-paper-muted dark:border-[#EDF2EE]/10 dark:bg-night-bg sm:aspect-[16/10] sm:min-h-0"
    >
      {project.slug === "campus-placement-drive-management-system" && (
        <CampusPlacementCover />
      )}
      {project.slug === "crowdsourced-data-privacy-analyzer" && (
        <PrivacyAnalyzerCover />
      )}
      {project.slug === "web-controlled-autonomous-delivery-robot" && (
        <DeliveryRobotCover />
      )}
    </div>
  );
}

function CampusPlacementCover() {
  return (
    <div className="flex h-full min-h-[220px] w-full flex-col justify-between gap-3 bg-gradient-to-br from-[#1F4D3A] via-[#1B4232] to-[#132E23] p-4 text-[#FAF8F3] sm:min-h-0 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[#E6EFE9]/85 sm:text-[11px]">
        <span>Role-Based Platform</span>
        <span className="rounded-full border border-[#C49A45]/50 px-2 py-0.5 text-[10px] text-[#E6EFE9]">
          React · Express · MongoDB
        </span>
      </div>

      {/* Stylized workflow diagram */}
      <div className="my-auto grid grid-cols-3 gap-1.5 py-1 sm:gap-2.5 sm:py-2">
        {["Students", "Coord.", "Admin"].map((role) => (
          <div
            key={role}
            className="min-w-0 rounded-lg border border-white/15 bg-white/10 p-2 backdrop-blur-sm sm:p-2.5"
          >
            <div className="mb-2 h-1.5 w-6 rounded-full bg-[#C49A45]" />
            <p className="truncate text-[11px] font-medium text-white sm:text-xs">
              {role}
            </p>
            <div className="mt-2 space-y-1">
              <div className="h-1 w-full rounded bg-white/25" />
              <div className="h-1 w-2/3 rounded bg-white/15" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2.5 text-[11px] text-[#E6EFE9]/85">
        <span>Eligibility · Applications · Seats</span>
        <span>JWT Auth</span>
      </div>
    </div>
  );
}

function PrivacyAnalyzerCover() {
  return (
    <div className="flex h-full min-h-[220px] w-full flex-col justify-between gap-3 bg-gradient-to-br from-[#E6EFE9] via-[#DCE9E1] to-[#CFE0D6] p-4 text-[#17201B] dark:from-[#16271F] dark:via-[#14221B] dark:to-[#101C16] dark:text-[#EDF2EE] sm:min-h-0 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-forest dark:text-night-accent sm:text-[11px]">
        <span>Manifest V3 Extension</span>
        <span className="rounded-full border border-forest/25 px-2 py-0.5 text-[10px] dark:border-night-accent/30">
          Chrome · Node · MongoDB
        </span>
      </div>

      <div className="my-auto flex items-center gap-3 py-1 sm:gap-4 sm:py-2">
        <svg
          viewBox="0 0 88 88"
          className="h-14 w-14 shrink-0 sm:h-20 sm:w-20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M44 10L72 21V42C72 58.5 60 72.2 44 78C28 72.2 16 58.5 16 42V21L44 10Z"
            className="fill-forest/15 stroke-forest dark:fill-night-accent/15 dark:stroke-night-accent"
            strokeWidth="2.2"
          />
          <circle
            cx="44"
            cy="43"
            r="12"
            className="stroke-gold"
            strokeWidth="2.2"
          />
          <path
            d="M39.5 43.5L42.5 46.5L49 40"
            className="stroke-forest dark:stroke-night-accent"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="min-w-0 flex-1 space-y-2 rounded-lg border border-[#17201B]/10 bg-white/75 p-2.5 dark:border-[#EDF2EE]/10 dark:bg-night-surface/80 sm:p-3">
          <div className="flex items-center justify-between gap-2 text-xs font-medium">
            <span className="truncate">Domain Signal Check</span>
            <span className="h-2 w-2 shrink-0 rounded-full bg-forest dark:bg-night-accent" />
          </div>
          <div className="h-1.5 w-full rounded bg-[#17201B]/10 dark:bg-white/10" />
          <div className="h-1.5 w-4/5 rounded bg-[#17201B]/10 dark:bg-white/10" />
          <p className="text-[11px] text-ink-muted dark:text-night-muted">
            Crowdsourced Reports &amp; Moderation
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#17201B]/10 pt-2.5 text-[11px] text-ink-muted dark:border-[#EDF2EE]/10 dark:text-night-muted">
        <span>Privacy &amp; Security Risk Analysis</span>
        <span>REST API</span>
      </div>
    </div>
  );
}

function DeliveryRobotCover() {
  return (
    <div className="flex h-full min-h-[220px] w-full flex-col justify-between gap-3 bg-gradient-to-br from-[#F4EFE2] via-[#EFE7D5] to-[#E6DEC9] p-4 text-[#17201B] dark:from-[#1B241E] dark:via-[#17211B] dark:to-[#121A15] dark:text-[#EDF2EE] sm:min-h-0 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-forest dark:text-night-accent sm:text-[11px]">
        <span>In Progress · Final Year</span>
        <span className="rounded-full border border-[#C49A45]/60 px-2 py-0.5 text-[10px]">
          ESP32 · React · FIFO
        </span>
      </div>

      <div className="my-auto grid grid-cols-3 items-center gap-1.5 py-1 sm:gap-2 sm:py-2">
        <div className="min-w-0 rounded-lg border border-[#17201B]/15 bg-white/80 p-2 text-center dark:border-[#EDF2EE]/15 dark:bg-night-surface/80 sm:p-2.5">
          <p className="text-[10px] uppercase tracking-wider text-ink-muted dark:text-night-muted">
            UI
          </p>
          <p className="mt-1 truncate text-[11px] font-semibold sm:text-xs">
            Operator
          </p>
        </div>
        <div className="min-w-0 rounded-lg border border-forest/25 bg-forest p-2 text-center text-paper dark:border-night-accent/30 dark:bg-[#1E3B2D] sm:p-2.5">
          <p className="text-[10px] uppercase tracking-wider text-paper/75">
            Queue
          </p>
          <p className="mt-1 truncate text-[11px] font-semibold sm:text-xs">
            FIFO API
          </p>
        </div>
        <div className="min-w-0 rounded-lg border border-[#17201B]/15 bg-white/80 p-2 text-center dark:border-[#EDF2EE]/15 dark:bg-night-surface/80 sm:p-2.5">
          <p className="text-[10px] uppercase tracking-wider text-ink-muted dark:text-night-muted">
            Target
          </p>
          <p className="mt-1 truncate text-[11px] font-semibold sm:text-xs">
            ESP32 Sim
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#17201B]/15 pt-2.5 text-[11px] text-ink-muted dark:border-[#EDF2EE]/10 dark:text-night-muted">
        <span>Task Dispatch &amp; Simulator</span>
        <span>JWT Protected</span>
      </div>
    </div>
  );
}
