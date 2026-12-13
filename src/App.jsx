import { Suspense, lazy, useMemo, useState } from "react";
import { siteContent } from "./data/content";
import { useTheme } from "./hooks/useTheme";
import { useActiveSection } from "./hooks/useActiveSection";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Achievements } from "./components/Achievements";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

const ProjectModal = lazy(() => import("./components/ProjectModal"));
const ResumeModal = lazy(() => import("./components/ResumeModal"));

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => siteContent.nav.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-night-bg dark:text-night-text">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper dark:focus:bg-night-accent dark:focus:text-night-bg"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects onSelectProject={setSelectedProject} />
        <Achievements />
        <Education />
        <Contact />
      </main>

      <Footer />

      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
        {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
      </Suspense>
    </div>
  );
}
