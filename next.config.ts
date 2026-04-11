import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Static HTML export for hosts like Netlify (publish `dist/`).
  output: "export",
  // Parent directory has its own package-lock.json; pin the app root so Turbopack does not infer the wrong workspace.
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
