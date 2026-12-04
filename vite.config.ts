import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { normalizeBasePath } from "./scripts/prepare-github-pages.ts";

// GitHub Pages mode skips Nitro and TanStack's prerenderer: the build emits the plain
// client bundle plus a server bundle, and scripts/prepare-github-pages.ts renders each
// public route to static HTML from that bundle.
const githubPages = process.env["GITHUB_PAGES"] === "true";
const basePath = normalizeBasePath(process.env["BASE_PATH"]);

export default defineConfig({
  ...(githubPages ? { vite: { base: basePath === "/" ? "/" : `${basePath}/` } } : {}),
  tanstackStart: {
    server: { entry: "server" },
    ...(githubPages ? { router: { basepath: basePath } } : {}),
  },
  ...(githubPages ? { nitro: false } : {}),
});
