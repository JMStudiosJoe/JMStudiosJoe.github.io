import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the built site works at the repo root or any sub-path
// (e.g. https://<user>.github.io/<repo>/) without config changes.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
