import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserOrOrgSite = repository?.endsWith(".github.io") ?? false;
const base = process.env.GITHUB_ACTIONS
  ? isUserOrOrgSite
    ? "/"
    : `/${repository ?? "dotone-reel-finder-task"}/`
  : "/";

// https://vite.dev/config/
export default defineConfig({
  base,
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
});
