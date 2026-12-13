import { copyFile, cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

export const PUBLIC_ROUTES = [
  "/",
  "/home",
  "/about",
  "/news",
  "/shows",
  "/media",
  "/clients",
  "/folks",
  "/contact",
] as const;

const ASSET_PATH_PREFIX = "/__l5e/assets-v1/";
const TEXT_EXTENSIONS = new Set([
  ".html",
  ".js",
  ".mjs",
  ".css",
  ".json",
  ".svg",
  ".xml",
  ".txt",
  ".webmanifest",
]);
const DOWNLOAD_CONCURRENCY = 6;
const DOWNLOAD_ATTEMPTS = 3;

type AssetPointer = {
  url: string;
};

type ServerEntry = {
  fetch: (request: Request, env?: unknown, ctx?: unknown) => Promise<Response> | Response;
};

type RenderOptions = {
  clientDir: string;
  outputDir: string;
  basePath: string;
  server: ServerEntry;
};

export function routeUrl(route: string, basePath: string): string {
  const prefix = basePath === "/" ? "" : basePath;
  return `http://localhost${prefix}${route === "/" ? "/" : route}`;
}

/** Renders every public route to <route>/index.html next to a copy of the client bundle. */
export async function renderStaticPages(options: RenderOptions): Promise<void> {
  const basePath = normalizeBasePath(options.basePath);
  const outputDir = path.resolve(options.outputDir);
  await rm(outputDir, { recursive: true, force: true });
  await mkdir(outputDir, { recursive: true });
  await cp(options.clientDir, outputDir, { recursive: true });

  for (const route of PUBLIC_ROUTES) {
    const response = await options.server.fetch(
      new Request(routeUrl(route, basePath), { headers: { accept: "text/html" } }),
    );
    const html = await response.text();
    if (response.status !== 200 || !html.includes("<html")) {
      throw new Error(`Rendering ${route} failed with status ${response.status}`);
    }
    const htmlPath = path.join(
      outputDir,
      route === "/" ? "index.html" : `${route.slice(1)}/index.html`,
    );
    await mkdir(path.dirname(htmlPath), { recursive: true });
    await writeFile(htmlPath, html);
  }
}

type PrepareOptions = {
  projectRoot: string;
  outputDir: string;
  basePath: string;
  assetOrigin: string;
  fetchImpl: typeof fetch;
};

export function normalizeBasePath(value: string | undefined): string {
  const candidate = (value || "/").trim();
  const withLeadingSlash = candidate.startsWith("/") ? candidate : `/${candidate}`;
  const normalized = withLeadingSlash.replace(/\/+$/, "") || "/";

  if (
    normalized.includes("?") ||
    normalized.includes("#") ||
    normalized.includes("\\") ||
    normalized.split("/").some((segment) => segment === "." || segment === "..")
  ) {
    throw new Error(`Invalid GitHub Pages base path: ${value}`);
  }

  return normalized;
}

export function prefixAssetUrls(contents: string, basePath: string): string {
  if (basePath === "/") return contents;

  const marker = "__KID_BUTTONS_ASSET_ROOT__";
  const prefixedRoot = `${basePath}${ASSET_PATH_PREFIX}`;

  // The marker makes this operation idempotent when the script is run again.
  return contents
    .replaceAll(prefixedRoot, marker)
    .replaceAll(ASSET_PATH_PREFIX, prefixedRoot)
    .replaceAll(marker, prefixedRoot);
}

async function listFilesRecursively(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directory, entry.name);
      return entry.isDirectory() ? listFilesRecursively(entryPath) : [entryPath];
    }),
  );
  return files.flat();
}

async function downloadAsset(
  pointerPath: string,
  outputDir: string,
  assetOrigin: string,
  fetchImpl: typeof fetch,
): Promise<void> {
  const pointer = JSON.parse(await readFile(pointerPath, "utf8")) as AssetPointer;
  if (!pointer.url.startsWith(ASSET_PATH_PREFIX)) {
    throw new Error(`Unexpected asset URL in ${pointerPath}: ${pointer.url}`);
  }

  const destination = path.join(outputDir, pointer.url);
  if (!destination.startsWith(`${path.resolve(outputDir)}${path.sep}`)) {
    throw new Error(`Asset destination escapes the publish directory: ${pointer.url}`);
  }

  const source = new URL(pointer.url, assetOrigin);
  let lastError: Error | undefined;

  for (let attempt = 1; attempt <= DOWNLOAD_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetchImpl(source);
      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
      await mkdir(path.dirname(destination), { recursive: true });
      await writeFile(destination, Buffer.from(await response.arrayBuffer()));
      return;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
    }
  }

  throw new Error(`Could not download ${source.href}: ${lastError?.message ?? "unknown error"}`);
}

async function downloadAssets(
  projectRoot: string,
  outputDir: string,
  assetOrigin: string,
  fetchImpl: typeof fetch,
): Promise<number> {
  const assetsDir = path.join(projectRoot, "src", "assets");
  const pointerPaths = (await readdir(assetsDir))
    .filter((name) => name.endsWith(".asset.json"))
    .sort()
    .map((name) => path.join(assetsDir, name));

  let nextIndex = 0;
  const workers = Array.from(
    { length: Math.min(DOWNLOAD_CONCURRENCY, pointerPaths.length) },
    async () => {
      while (nextIndex < pointerPaths.length) {
        const pointerPath = pointerPaths[nextIndex];
        nextIndex += 1;
        if (pointerPath) await downloadAsset(pointerPath, outputDir, assetOrigin, fetchImpl);
      }
    },
  );
  await Promise.all(workers);
  return pointerPaths.length;
}

async function rewriteAssetReferences(outputDir: string, basePath: string): Promise<void> {
  if (basePath === "/") return;

  const files = await listFilesRecursively(outputDir);
  await Promise.all(
    files
      .filter((file) => TEXT_EXTENSIONS.has(path.extname(file)))
      .map(async (file) => {
        const original = await readFile(file, "utf8");
        const rewritten = prefixAssetUrls(original, basePath);
        if (rewritten !== original) await writeFile(file, rewritten);
      }),
  );
}

async function copyCustomDomain(projectRoot: string, outputDir: string): Promise<boolean> {
  const candidates = [path.join(projectRoot, "CNAME"), path.join(projectRoot, "public", "CNAME")];

  for (const source of candidates) {
    try {
      await copyFile(source, path.join(outputDir, "CNAME"));
      return true;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }

  return false;
}

export async function validateGithubPagesOutput(
  outputDir: string,
  hasCustomDomain: boolean,
): Promise<void> {
  const requiredFiles = PUBLIC_ROUTES.map((route) =>
    route === "/" ? "index.html" : `${route.slice(1)}/index.html`,
  );
  requiredFiles.push("404.html", ".nojekyll");
  if (hasCustomDomain) requiredFiles.push("CNAME");

  for (const file of requiredFiles) {
    try {
      await readFile(path.join(outputDir, file));
    } catch {
      throw new Error(`Missing GitHub Pages output file: ${path.join(outputDir, file)}`);
    }
  }
}

export async function prepareGithubPages(
  options: PrepareOptions,
): Promise<{ assets: number; routes: number }> {
  const basePath = normalizeBasePath(options.basePath);
  const outputDir = path.resolve(options.outputDir);

  for (const route of PUBLIC_ROUTES) {
    const htmlPath = path.join(
      outputDir,
      route === "/" ? "index.html" : `${route.slice(1)}/index.html`,
    );
    try {
      await readFile(htmlPath, "utf8");
    } catch {
      throw new Error(`Missing prerendered page for ${route}: ${htmlPath}`);
    }
  }

  await rewriteAssetReferences(outputDir, basePath);
  const assets = await downloadAssets(
    options.projectRoot,
    outputDir,
    options.assetOrigin,
    options.fetchImpl,
  );
  const hasCustomDomain = await copyCustomDomain(options.projectRoot, outputDir);

  // GitHub Pages serves this file for unknown URLs. The router then restores
  // client-side navigation instead of showing GitHub's default 404 page.
  await copyFile(path.join(outputDir, "index.html"), path.join(outputDir, "404.html"));
  await writeFile(path.join(outputDir, ".nojekyll"), "");
  await validateGithubPagesOutput(outputDir, hasCustomDomain);

  return { assets, routes: PUBLIC_ROUTES.length };
}

async function main(): Promise<void> {
  const projectRoot = process.cwd();
  const outputDir =
    process.env["GITHUB_PAGES_OUTPUT"] || path.join(projectRoot, ".output", "public");
  const basePath = process.env["BASE_PATH"] || "/";
  const serverPath = path.join(projectRoot, "dist", "server", "server.js");
  const serverModule = (await import(pathToFileURL(serverPath).href)) as { default: ServerEntry };
  await renderStaticPages({
    clientDir: path.join(projectRoot, "dist", "client"),
    outputDir,
    basePath,
    server: serverModule.default,
  });
  const result = await prepareGithubPages({
    projectRoot,
    outputDir,
    basePath,
    assetOrigin: process.env["LOVABLE_ASSET_ORIGIN"] || "https://kidbuttons.lovable.app",
    fetchImpl: fetch,
  });
  console.log(`Prepared ${result.routes} routes and ${result.assets} assets for GitHub Pages.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await main();
}
