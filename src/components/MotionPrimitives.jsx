import { useEffect, useRef, useState } from "react";

export function SectionWrapper({ id, className = "", children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 520px" }}
      className={`py-16 transition-[opacity,transform] duration-500 ease-out md:py-24 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    >
      <div className="mx-auto max-w-container px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHeader({ eyebrow, heading }) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 rounded-full bg-gold"
        />
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest dark:text-night-accent">
          {eyebrow}
        </p>
      </div>
      {heading && (
        <h2 className="font-serif text-3xl text-ink dark:text-night-text sm:text-4xl">
          {heading}
        </h2>
      )}
    </div>
  );
}
