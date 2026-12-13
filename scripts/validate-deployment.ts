import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseDocument } from "yaml";

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await readFile(filePath);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
    throw error;
  }
}

export async function validateWorkflowSyntax(workflowsDir: string): Promise<string[]> {
  let entries: string[];
  try {
    entries = await readdir(workflowsDir);
  } catch {
    throw new Error(`Missing GitHub Actions workflow directory: ${workflowsDir}`);
  }

  const files = entries.filter((name) => /\.ya?ml$/.test(name)).sort();
  if (files.length === 0) throw new Error(`No YAML workflow files found in ${workflowsDir}`);

  for (const name of files) {
    const filePath = path.join(workflowsDir, name);
    const source = await readFile(filePath, "utf8");
    const document = parseDocument(source, { prettyErrors: true });
    if (document.errors.length > 0) {
      const details = document.errors.map((error) => error.message).join("\n");
      throw new Error(`Invalid YAML in ${filePath}:\n${details}`);
    }
  }

  return files;
}

export async function validatePagesOutput(
  projectRoot: string,
  outputDir: string,
): Promise<{ customDomain: boolean; files: number }> {
  let entries: string[];
  try {
    entries = await readdir(outputDir);
  } catch {
    throw new Error(`Missing GitHub Pages output directory: ${outputDir}`);
  }
  if (entries.length === 0) throw new Error(`GitHub Pages output directory is empty: ${outputDir}`);

  const rootDomain = path.join(projectRoot, "CNAME");
  const publicDomain = path.join(projectRoot, "public", "CNAME");
  const customDomain = (await fileExists(rootDomain)) || (await fileExists(publicDomain));
  const requiredFiles = customDomain ? ["index.html", "CNAME"] : ["index.html"];

  for (const name of requiredFiles) {
    const filePath = path.join(outputDir, name);
    if (!(await fileExists(filePath))) {
      throw new Error(`Missing required GitHub Pages output file: ${filePath}`);
    }
  }

  return { customDomain, files: entries.length };
}

async function main(): Promise<void> {
  const mode = process.argv[2] || "all";
  const projectRoot = process.cwd();

  if (mode === "workflows" || mode === "all") {
    const files = await validateWorkflowSyntax(path.join(projectRoot, ".github", "workflows"));
    console.log(`Validated YAML syntax in ${files.length} workflow file(s): ${files.join(", ")}`);
  }

  if (mode === "output" || mode === "all") {
    const outputDir = path.resolve(process.env["GITHUB_PAGES_OUTPUT"] || ".output/public");
    const result = await validatePagesOutput(projectRoot, outputDir);
    console.log(
      `Validated non-empty GitHub Pages output (${result.files} entries), index.html and ${
        result.customDomain ? "CNAME" : "no CNAME required"
      }.`,
    );
  }

  if (!new Set(["workflows", "output", "all"]).has(mode)) {
    throw new Error(`Unknown validation mode: ${mode}. Use workflows, output or all.`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await main();
}
