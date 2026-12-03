import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { normalizeBasePath, PUBLIC_ROUTES } from "./scripts/prepare-github-pages.ts";

const githubPages = process.env["GITHUB_PAGES"] === "true";
const basePath = normalizeBasePath(process.env["BASE_PATH"]);

function sanitizeNonHtmlInput(input: unknown, fallback: string): unknown {
  if (typeof input === "string") {
    return input.endsWith(".html") ? fallback : input;
  }
  if (Array.isArray(input)) {
    const filtered = input.filter((item) => typeof item !== "string" || !item.endsWith(".html"));
    return filtered.length > 0 ? filtered : fallback;
  }
  if (input && typeof input === "object") {
    const entries = Object.entries(input).filter(
      ([, value]) => typeof value !== "string" || !value.endsWith(".html"),
    );
    return entries.length > 0 ? Object.fromEntries(entries) : fallback;
  }
  return input;
}

export default defineConfig({
  ...(githubPages
    ? {
        vite: {
          base: basePath === "/" ? "/" : `${basePath}/`,
          plugins: [
            {
              name: "fix-nitro-ssr-input",
              configEnvironment(name, config) {
                if (name !== "client") {
                  config.build ??= {};
                  config.build.rolldownOptions ??= {};
                  if (config.build.rolldownOptions.input !== undefined) {
                    config.build.rolldownOptions.input = sanitizeNonHtmlInput(
                      config.build.rolldownOptions.input,
                      "src/server.ts",
                    ) as typeof config.build.rolldownOptions.input;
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
          pages: PUBLIC_ROUTES.map((path) => ({ path })),
          prerender: { enabled: true, autoStaticPathsDiscovery: false },
        }
      : {}),
  },
  ...(githubPages ? { nitro: { preset: "static" } } : {}),
});
