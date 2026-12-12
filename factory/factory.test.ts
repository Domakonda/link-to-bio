// Keeps the factory's files consistent with spec/05-factory.md. Run by `make check`.
import { expect, test } from "bun:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (path: string) => Bun.file(root + path).text();

const AGENTS: Record<string, { model: string; tools: string }> = {
  "spec-writer": { model: "opus", tools: "Read, Grep, Glob, Write" },
  builder: { model: "inherit", tools: "Read, Grep, Glob, Bash, Edit, Write" },
  "review-security": { model: "opus", tools: "Read, Grep, Glob, Bash, Write" },
  "review-ux": { model: "sonnet", tools: "Read, Grep, Glob, Bash, Write" },
  "review-ui": { model: "sonnet", tools: "Read, Grep, Glob, Bash, Write" },
  "review-code": { model: "sonnet", tools: "Read, Grep, Glob, Bash, Write" },
  approver: { model: "inherit", tools: "Read, Grep, Glob, Bash, Write" },
};
const STAGES = ["spec", "build", "review", "approver", "merged", "pr-open", "needs-human"];
const COMMANDS = ["next", "approve", "rework"];

function frontmatter(source: string): Record<string, string> {
  const block = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
  return Object.fromEntries(
    block.split(/\r?\n/).map((line) => {
      const at = line.indexOf(":");
      return [line.slice(0, at).trim(), line.slice(at + 1).trim()];
    }),
  );
}

test("F1 all seven agent files exist with the spec's name, model and tools", async () => {
  for (const [name, expected] of Object.entries(AGENTS)) {
    const file = Bun.file(`${root}.claude/agents/${name}.md`);
    expect({ name, exists: await file.exists() }).toEqual({ name, exists: true });
    const meta = frontmatter(await file.text());
    expect({ name: meta.name, model: meta.model, tools: meta.tools }).toEqual({ name, ...expected });
    expect(meta.description?.length ?? 0).toBeGreaterThan(0);
  }
});

test("F2 SKILL.md is user-only and names every agent, stage and command", async () => {
  const skill = await read(".claude/skills/factory/SKILL.md");
  const meta = frontmatter(skill);
  expect(meta.name).toBe("factory");
  expect(meta["disable-model-invocation"]).toBe("true");
  const missing = [...Object.keys(AGENTS), ...STAGES, ...COMMANDS].filter(
    (word) => !skill.includes(`\`${word}\``),
  );
  expect(missing).toEqual([]);
});

test("F2 SKILL.md carries the spec's loop diagram unchanged", async () => {
  const diagram = (source: string) => source.match(/```text\r?\n\s+┌[\s\S]*?```/)?.[0]?.replace(/\r/g, "");
  const fromSpec = diagram(await read("spec/05-factory.md"));
  expect(fromSpec).toBeDefined();
  expect(diagram(await read(".claude/skills/factory/SKILL.md"))).toBe(fromSpec);
});

function ignored(path: string): boolean {
  return Bun.spawnSync(["git", "check-ignore", "-q", path], { cwd: root }).exitCode === 0;
}

test("F3 job state and worktrees are ignored, factory sources are not", () => {
  for (const path of ["factory/board.json", "factory/jobs/x/spec.md", ".claude/worktrees/x"]) {
    expect({ path, ignored: ignored(path) }).toEqual({ path, ignored: true });
  }
  const tracked = [
    "factory/dashboard.html",
    "factory/backlog.md",
    ".claude/skills/factory/SKILL.md",
    ...Object.keys(AGENTS).map((name) => `.claude/agents/${name}.md`),
  ];
  for (const path of tracked) {
    expect({ path, ignored: ignored(path) }).toEqual({ path, ignored: false });
  }
});

test("F4 dashboard is self-contained, never uses innerHTML, and its colors match design.md", async () => {
  const html = await read("factory/dashboard.html");
  expect(html).not.toMatch(/(src|href)\s*=\s*["']?(https?:)?\/\//i);
  expect(html).not.toMatch(/url\(\s*["']?(https?:)?\/\//i);
  expect(html).not.toMatch(/@import|fetch\(\s*["'`]https?:/i);
  expect(html).not.toMatch(/innerHTML|outerHTML|insertAdjacentHTML|document\.write/);

  const design = await read("design.md");
  const declared = new Map(
    [...design.matchAll(/(--color-[\w-]+):\s*(#[0-9A-Fa-f]{3,8});/g)].map((m) => [m[1], m[2]!.toUpperCase()]),
  );
  const rootBlock = html.match(/:root\s*\{([\s\S]*?)\}/)?.[1] ?? "";
  const colors = [...rootBlock.matchAll(/(--[\w-]+):\s*(#[0-9A-Fa-f]{3,8});/g)];
  expect(colors.length).toBeGreaterThan(0);
  for (const [, name, value] of colors) {
    expect({ name, value: value!.toUpperCase() }).toEqual({ name, value: declared.get(name!) ?? "not in design.md" });
  }
});
