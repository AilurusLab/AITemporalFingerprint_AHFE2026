import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://ailuruslab.github.io/AITemporalFingerprint_AHFE2026/
export default defineConfig({
  base: "/AITemporalFingerprint_AHFE2026/",
  plugins: [react()],
});
