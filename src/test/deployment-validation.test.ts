import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { validatePagesOutput, validateWorkflowSyntax } from "../../scripts/validate-deployment.ts";

async function temporaryDirectory(): Promise<string> {
  return mkdtemp(path.join(os.tmpdir(), "kid-buttons-validation-"));
}

describe("deployment validation", () => {
  it("parses every YAML workflow in the repository", async () => {
    const files = await validateWorkflowSyntax(path.resolve(".github/workflows"));
    expect(files).toContain("deploy-pages.yml");
  });

  it("rejects invalid workflow YAML", async () => {
    const directory = await temporaryDirectory();
    await writeFile(path.join(directory, "broken.yml"), "jobs:\n  deploy:\n   steps:\n  bad-indent: true\n");
    await expect(validateWorkflowSyntax(directory)).rejects.toThrow("Invalid YAML");
  });

  it("rejects malformed YAML syntax", async () => {
    const directory = await temporaryDirectory();
    await writeFile(path.join(directory, "broken.yml"), "jobs: [\n");
    await expect(validateWorkflowSyntax(directory)).rejects.toThrow("Invalid YAML");
  });

  it("accepts a non-empty output with index.html and the required custom domain", async () => {
    const root = await temporaryDirectory();
    const output = path.join(root, "output");
    await mkdir(path.join(root, "public"), { recursive: true });
    await mkdir(output);
    await writeFile(path.join(root, "public", "CNAME"), "kidbuttons.rotation.city\n");
    await writeFile(path.join(output, "index.html"), "<html></html>");
    await writeFile(path.join(output, "CNAME"), "kidbuttons.rotation.city\n");

    await expect(validatePagesOutput(root, output)).resolves.toEqual({ customDomain: true, files: 2 });
  });

  it("rejects a missing output directory", async () => {
    const root = await temporaryDirectory();
    await expect(validatePagesOutput(root, path.join(root, "missing"))).rejects.toThrow(
      "Missing GitHub Pages output directory",
    );
  });

  it("rejects an empty output directory", async () => {
    const root = await temporaryDirectory();
    await expect(validatePagesOutput(root, root)).rejects.toThrow("output directory is empty");
  });

  it("rejects output without index.html", async () => {
    const root = await temporaryDirectory();
    await writeFile(path.join(root, "asset.txt"), "content");
    await expect(validatePagesOutput(root, root)).rejects.toThrow("index.html");
  });

  it("rejects output without CNAME when the repository configures a custom domain", async () => {
    const root = await temporaryDirectory();
    await mkdir(path.join(root, "public"));
    await writeFile(path.join(root, "public", "CNAME"), "kidbuttons.rotation.city\n");
    await writeFile(path.join(root, "index.html"), "<html></html>");
    await expect(validatePagesOutput(root, root)).rejects.toThrow("CNAME");
  });
});
