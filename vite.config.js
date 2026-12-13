import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const VIRTUAL_ID = "virtual:public-assets";
const RESOLVED_VIRTUAL_ID = "\0" + VIRTUAL_ID;

/**
 * Inspects `public/` at build/dev time so optional assets (`profile.jpg`,
 * `resume.pdf`, `projects/*`) are only referenced when actually present on disk,
 * preventing 404 console errors while automatically picking them up once added.
 */
function publicAssetsPlugin() {
  let rootDir = process.cwd();

  const readPublicAssets = () => {
    const publicDir = path.join(rootDir, "public");
    const hasResume = fs.existsSync(path.join(publicDir, "resume.pdf"));
    const hasProfilePhoto = fs.existsSync(path.join(publicDir, "profile.jpg"));

    const projectsDir = path.join(publicDir, "projects");
    const projectImages = {};
    if (fs.existsSync(projectsDir)) {
      for (const file of fs.readdirSync(projectsDir)) {
        const ext = path.extname(file).toLowerCase();
        if ([".png", ".jpg", ".jpeg", ".webp", ".avif"].includes(ext)) {
          const slug = path.basename(file, ext);
          projectImages[slug] = `/projects/${file}`;
        }
      }
    }

    return { hasResume, hasProfilePhoto, projectImages };
  };

  return {
    name: "portfolio-public-assets",
    configResolved(config) {
      rootDir = config.root;
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        return `export default ${JSON.stringify(readPublicAssets())};`;
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), publicAssetsPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
        },
      },
    },
  },
});
