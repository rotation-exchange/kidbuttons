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
              configEnvironment(name, config) {
                if (name === "ssr" || name === "nitro") {
                  config.build ??= {};
                  config.build.rolldownOptions ??= {};
                  if (
                    typeof config.build.rolldownOptions.input === "string" &&
                    config.build.rolldownOptions.input.endsWith(".html")
                  ) {
                    config.build.rolldownOptions.input = "src/server.ts";
                  }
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
