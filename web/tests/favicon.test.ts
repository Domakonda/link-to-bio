import { expect, test } from "bun:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../..", import.meta.url));
const read = (path: string) => Bun.file(root + path).text();
const svg = await read("web/public/favicon.svg");
const design = await read("design.md");

// Element names in document order, after checking the tags nest correctly.
function elements(xml: string): string[] {
  const body = xml.replace(/<\?xml[\s\S]*?\?>/, "").replace(/<!--[\s\S]*?-->/g, "");
  const names: string[] = [];
  const open: string[] = [];
  for (const [tag, close, name, selfClose] of body.matchAll(
    /<(\/?)([A-Za-z][\w:.-]*)(?:\s+[\w:.-]+="[^"<]*")*\s*(\/?)>/g,
  )) {
    if (!name || tag === undefined) continue;
    if (close) {
      if (open.pop() !== name) throw new Error(`mismatched </${name}>`);
      continue;
    }
    if (open.length === 0 && names.length > 0) throw new Error("more than one root");
    names.push(name);
    if (!selfClose) open.push(name);
  }
  if (open.length > 0) throw new Error(`unclosed <${open.join(", ")}>`);
  const leftover = body.replace(/<[^>]*>/g, "").trim();
  if (leftover !== "" || /<(?![A-Za-z/])/.test(body)) throw new Error("stray text or tag");
  return names;
}

// Palette name to lowercase hex, from design.md.
const palette = new Map(
  [...design.matchAll(/--color-(\w+): (#[\da-f]{6});/gi)].map(([, name, hex]) => [
    name ?? "",
    (hex ?? "").toLowerCase(),
  ]),
);

// Approved surface to foreground pairs as hex, from the table in design.md.
const approved = new Set(
  [...design.matchAll(/^\| ([a-z, ]+) \| ([^|]+) \|$/gm)].flatMap(([, surfaces, fgs]) =>
    (surfaces ?? "").split(", ").flatMap((surface) =>
      [...(fgs ?? "").matchAll(/(?:^|, )(\w+) \(/g)].map(
        ([, fg]) => `${palette.get(surface)} on ${palette.get(fg ?? "")}`,
      ),
    ),
  ),
);

test("C1 favicon.svg is XML with an svg root and a viewBox", () => {
  const names = elements(svg);
  expect(names[0]).toBe("svg");
  expect(svg).toMatch(/^<svg\s[^>]*\bviewBox="[\d.\s-]+"/);
});

test("C2 favicon.svg uses only palette colors and loads nothing", () => {
  expect(palette.size).toBe(9);
  const hexes = svg.match(/#[\da-f]{3,8}\b/gi) ?? [];
  expect(hexes.length).toBeGreaterThan(0);
  const allowed = new Set(palette.values());
  expect(hexes.filter((hex) => !allowed.has(hex.toLowerCase()))).toEqual([]);

  expect(elements(svg).map((name) => name.toLowerCase())).not.toContain("script");
  expect(elements(svg).map((name) => name.toLowerCase())).not.toContain("foreignobject");
  expect(svg).not.toMatch(/\son\w+\s*=/i);
  const hrefs = [...svg.matchAll(/\s(?:xlink:)?href="([^"]*)"/g)].map(([, href]) => href);
  expect(hrefs.filter((href) => !href?.startsWith("#"))).toEqual([]);
  expect(svg).not.toMatch(/url\((?!#)/);
  expect(svg).not.toMatch(/@import/);
});

test("C3 the foreground on background pair is approved in design.md", () => {
  expect(approved.has("#ff7f66 on #ff7f66")).toBe(false);
  expect(approved.has("#0b3c49 on #ff7f66")).toBe(true);
  const colors = [...svg.matchAll(/(?:fill|stroke)="(#[\da-f]{3,8})"/gi)].map(
    ([, hex]) => (hex ?? "").toLowerCase(),
  );
  const [background, ...foreground] = colors;
  expect(foreground.length).toBeGreaterThan(0);
  for (const fg of foreground) {
    expect(`${background} on ${fg}`).toBeOneOf([...approved]);
  }
});
