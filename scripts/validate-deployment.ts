import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseDocument } from "yaml";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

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

    const workflow: unknown = document.toJS();
    if (!isRecord(workflow) || !isRecord(workflow.jobs) || Object.keys(workflow.jobs).length === 0) {
      throw new Error(`Invalid YAML in ${filePath}: expected a workflow mapping with a non-empty jobs mapping.`);
    }

    for (const [jobName, job] of Object.entries(workflow.jobs)) {
      if (!isRecord(job)) {
        throw new Error(`Invalid YAML in ${filePath}: job "${jobName}" must be a mapping.`);
      }
      if (typeof job.uses === "string") continue;
      if (!Array.isArray(job.steps) || job.steps.length === 0) {
        throw new Error(`Invalid YAML in ${filePath}: job "${jobName}" must define a non-empty steps list.`);
      }

      for (const [index, step] of job.steps.entries()) {
        if (!isRecord(step)) {
          throw new Error(`Invalid YAML in ${filePath}: step ${index + 1} in job "${jobName}" must be a mapping.`);
        }
        if (typeof step.uses !== "string" && typeof step.run !== "string") {
          throw new Error(
            `Invalid YAML in ${filePath}: step ${index + 1} in job "${jobName}" must define uses or run.`,
          );
        }
        for (const field of ["with", "env"] as const) {
          if (field in step && !isRecord(step[field])) {
            throw new Error(
              `Invalid YAML in ${filePath}: "${field}" in step ${index + 1} of job "${jobName}" must be a mapping.`,
            );
          }
        }
      }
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
