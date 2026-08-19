import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// When built for GitHub Pages, the site is served from
// https://<username>.github.io/<repo-name>/ — so assets need that
// repo-name subpath baked in. The GitHub Actions workflow sets
// VITE_BASE_PATH automatically; for local dev it defaults to "/".
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/",
  server: {
    port: 5173,
  },
});