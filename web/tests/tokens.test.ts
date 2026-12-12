import { expect, test } from "bun:test";
import { Glob } from "bun";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../..", import.meta.url));
const read = (path: string) => Bun.file(root + path).text();

test("tokens.css holds every CSS token in design.md", async () => {
  const tokens = await read("web/src/styles/tokens.css");
  const declared = [
    ...(await read("design.md")).matchAll(/^\s+(--[\w-]+: .+?;)/gm),
  ].map((match) => match[1] ?? "");
  expect(declared.length).toBeGreaterThan(30);
  expect(declared.filter((token) => !tokens.includes(token))).toEqual([]);
});

test("components use tokens, never raw values", async () => {
  const files = [...new Glob("**/*.astro").scanSync(`${root}web/src`)];
  expect(files.length).toBeGreaterThan(0);
  for (const file of files) {
    const source = await read(`web/src/${file}`);
    const styles = source.match(/<style[\s\S]*?<\/style>/g)?.join("") ?? "";
    const raw = styles.match(/#[\da-f]{3,8}\b|\b[\d.]+(px|r?em|m?s)\b|rgba?\(/gi);
    expect({ file, raw }).toEqual({ file, raw: null });
  }
});

test("C7 the avatar is a coral circle with ink display type", async () => {
  const page = await read("web/src/pages/[username].astro");
  const rule = page.match(/\.avatar \{[^}]*\}/)?.[0] ?? "";
  expect(rule).toContain("background: var(--accent-primary);");
  expect(rule).toContain("color: var(--text-on-light);");
  expect(rule).toContain("border-radius: var(--radius-pill);");
  expect(rule).toMatch(/font: var\(--text-display-[\w-]+\);/);
  expect(rule).toContain("width: var(--avatar-size);");
  expect(rule).toContain("height: var(--avatar-size);");
});
