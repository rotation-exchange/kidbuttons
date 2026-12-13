import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";

import {
  normalizeBasePath,
  prefixAssetUrls,
  prepareGithubPages,
  PUBLIC_ROUTES,
} from "../../scripts/prepare-github-pages.ts";

async function fixture(basePath: string) {
  const root = await mkdtemp(path.join(os.tmpdir(), "kid-buttons-pages-"));
  const outputDir = path.join(root, "public");
  const assetsDir = path.join(root, "src", "assets");
  await mkdir(assetsDir, { recursive: true });
  await mkdir(path.join(root, "public"), { recursive: true });
  await writeFile(path.join(root, "public", "CNAME"), "kidbuttons.rotation.city\n");

  for (const route of PUBLIC_ROUTES) {
    const directory = route === "/" ? outputDir : path.join(outputDir, route.slice(1));
    await mkdir(directory, { recursive: true });
    await writeFile(
      path.join(directory, "index.html"),
      '<html><img src="/__l5e/assets-v1/photo-id/photo.jpg"><script src="/assets/index.js"></script></html>',
    );
  }
  await mkdir(path.join(outputDir, "assets"), { recursive: true });
  await writeFile(
    path.join(outputDir, "assets", "index.js"),
    'const photo = "/__l5e/assets-v1/photo-id/photo.jpg"; export default photo;',
  );
  await writeFile(
    path.join(assetsDir, "photo.jpg.asset.json"),
    JSON.stringify({ url: "/__l5e/assets-v1/photo-id/photo.jpg" }),
  );

  const fetchImpl = async () => new Response(new Uint8Array([1, 2, 3]));
  await prepareGithubPages({
    projectRoot: root,
    outputDir,
    basePath,
    assetOrigin: "https://kidbuttons.lovable.app",
    fetchImpl: fetchImpl as typeof fetch,
  });

  return { root, outputDir };
}

describe("GitHub Pages preparation", () => {
  it("prefixes photo URLs with the repository path without changing them twice", () => {
    const original = '"/__l5e/assets-v1/photo-id/photo.jpg"';
    const once = prefixAssetUrls(original, "/kid-buttons");
    expect(once).toBe('"/kid-buttons/__l5e/assets-v1/photo-id/photo.jpg"');
    expect(prefixAssetUrls(once, "/kid-buttons")).toBe(once);
  });

  it("copies the app entry to 404.html and downloads the photos", async () => {
    const { outputDir } = await fixture("/kid-buttons");
    const index = await readFile(path.join(outputDir, "index.html"), "utf8");
    const fallback = await readFile(path.join(outputDir, "404.html"), "utf8");

    expect(fallback).toBe(index);
    expect(index).toContain('src="/kid-buttons/__l5e/assets-v1/photo-id/photo.jpg"');
    expect([
      ...(await readFile(path.join(outputDir, "__l5e/assets-v1/photo-id/photo.jpg"))),
    ]).toEqual([1, 2, 3]);
    expect(await readFile(path.join(outputDir, ".nojekyll"), "utf8")).toBe("");
  });

  it("keeps root-hosted asset URLs unchanged", async () => {
    const { outputDir } = await fixture("/");
    const index = await readFile(path.join(outputDir, "index.html"), "utf8");
    expect(index).toContain('src="/__l5e/assets-v1/photo-id/photo.jpg"');
  });

  it("copies the custom domain from public/CNAME into the deployment", async () => {
    const { outputDir } = await fixture("/");
    expect(await readFile(path.join(outputDir, "CNAME"), "utf8")).toBe(
      "kidbuttons.rotation.city\n",
    );
  });

  it("accepts a repository name and rejects path traversal in the base path", () => {
    expect(normalizeBasePath("kid-buttons/")).toBe("/kid-buttons");
    expect(() => normalizeBasePath("/../other-site")).toThrow("Invalid GitHub Pages base path");
  });
});

describe("GitHub Pages route URLs", () => {
  it("renders routes under the repository path", async () => {
    const { routeUrl } = await import("../../scripts/prepare-github-pages.ts");
    expect(routeUrl("/about", "/kid-buttons")).toBe("http://localhost/kid-buttons/about");
    expect(routeUrl("/", "/")).toBe("http://localhost/");
  });
});
