import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { normalizeBasePath, PUBLIC_ROUTES } from "./scripts/prepare-github-pages.ts";

const githubPages = process.env["GITHUB_PAGES"] === "true";
const basePath = normalizeBasePath(process.env["BASE_PATH"]);

export default defineConfig({
  ...(githubPages
    ? {
        vite: {
          base: basePath === "/" ? "/" : `${basePath}/`,
          plugins: [
            {
              name: "fix-nitro-ssr-input",
              configResolved(config) {
                const envConfig = config.environments?.nitro ?? config.environments?.ssr;
                const input = envConfig?.build?.rolldownOptions?.input;
                if (typeof input === "string" && input.endsWith(".html")) {
                  envConfig.build.rolldownOptions.input = "src/server.ts";
                }
              },
            },
          ],
        },
      }
    : {}),
  tanstackStart: {
    server: { entry: "server" },
    ...(githubPages
      ? {
          router: { basepath: basePath },
          pages: PUBLIC_ROUTES.map((path) => ({
            path: basePath === "/" ? path : `${basePath}${path === "/" ? "" : path}`,
          })),
          prerender: { enabled: true, autoStaticPathsDiscovery: false },
        }
      : {}),
  },
  ...(githubPages ? { nitro: { preset: "static" } } : {}),
});
