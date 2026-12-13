import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseDocument } from "yaml";

type WorkflowStep = {
  name?: string;
  run?: string;
  env?: Record<string, string>;
};

async function readWorkflow() {
  const source = await readFile(path.resolve(".github/workflows/deploy-pages.yml"), "utf8");
  const document = parseDocument(source, { prettyErrors: true });
  return { document, steps: workflowSteps(document.toJS()) };
}

function workflowSteps(value: unknown): WorkflowStep[] {
  if (typeof value !== "object" || value === null || !("jobs" in value)) return [];
  const jobs = value.jobs;
  if (typeof jobs !== "object" || jobs === null || !("deploy" in jobs)) return [];
  const deploy = jobs.deploy;
  if (
    typeof deploy !== "object" ||
    deploy === null ||
    !("steps" in deploy) ||
    !Array.isArray(deploy.steps)
  ) {
    return [];
  }
  return deploy.steps as WorkflowStep[];
}

function stepNamed(steps: WorkflowStep[], name: string): WorkflowStep {
  const step = steps.find((candidate) => candidate.name === name);
  if (!step) throw new Error(`Missing workflow step: ${name}`);
  return step;
}

describe("GitHub Pages workflow", () => {
  it("is valid YAML with a deploy job and ordered steps", async () => {
    const { document, steps } = await readWorkflow();
    expect(document.errors).toEqual([]);
    expect(steps.map((step) => step.name)).toEqual([
      "Check out the repository",
      "Set up Bun",
      "Set up Node.js for the deployment script",
      "Configure GitHub Pages",
      "Install locked dependencies",
      "Validate deployment configuration",
      "Set base path for the public URL",
      "Build all public pages",
      "Prepare and validate the static site",
      "Upload the static site",
      "Publish to GitHub Pages",
    ]);
  });

  it("installs exactly the dependency versions recorded in the lockfile", async () => {
    const { steps } = await readWorkflow();
    expect(stepNamed(steps, "Install locked dependencies").run).toBe(
      "bun install --frozen-lockfile",
    );
  });

  it("uses the static build and the expected Lovable asset origin", async () => {
    const { steps } = await readWorkflow();
    expect(stepNamed(steps, "Build all public pages").env).toEqual({ GITHUB_PAGES: "true" });
    expect(stepNamed(steps, "Prepare and validate the static site").env).toEqual({
      GITHUB_PAGES_OUTPUT: ".output/public",
      LOVABLE_ASSET_ORIGIN: "https://kidbuttons.lovable.app",
    });
  });

  it("uses the repository path only when no custom domain is configured", async () => {
    const { steps } = await readWorkflow();
    const run = stepNamed(steps, "Set base path for the public URL").run;
    expect(run).toContain('[ -f "CNAME" ] || [ -f "public/CNAME" ]');
    expect(run).toContain('echo "BASE_PATH=/"');
    expect(run).toContain('echo "BASE_PATH=/${GITHUB_REPOSITORY#*/}"');
  });
});
