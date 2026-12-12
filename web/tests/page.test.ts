import { afterAll, beforeAll, expect, test } from "bun:test";
import fixture from "../../api/tests/fixtures/profile.json";
import { fileURLToPath } from "node:url";

// Builds the site and runs the real server against a stub API.
const webDir = fileURLToPath(new URL("..", import.meta.url));
let respond: () => Response;
let apiRequests = 0;
const api = Bun.serve({
  port: 0,
  fetch: () => {
    apiRequests++;
    return respond();
  },
});
let server: Bun.Subprocess | undefined;
let origin = "";

async function freePort(): Promise<number> {
  const probe = Bun.serve({ port: 0, fetch: () => new Response() });
  const { port } = probe;
  await probe.stop(true);
  if (port === undefined) throw new Error("no free port");
  return port;
}

beforeAll(async () => {
  const build = Bun.spawnSync(["bun", "run", "build"], { cwd: webDir });
  if (!build.success) throw new Error(build.stderr.toString());

  const port = await freePort();
  origin = `http://127.0.0.1:${port}`;
  respond = () => Response.json(fixture);
  server = Bun.spawn(["bun", "run", "start"], {
    cwd: webDir,
    env: {
      ...process.env,
      HOST: "127.0.0.1",
      PORT: String(port),
      API_URL: api.url.href,
    },
    stdout: "ignore",
    stderr: "ignore",
  });
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await fetch(origin).catch(() => null)) return;
    await Bun.sleep(50);
  }
  throw new Error("web server did not start");
}, 60_000);

afterAll(async () => {
  server?.kill();
  await server?.exited;
  await api.stop(true);
});

async function load(handler: () => Response) {
  respond = handler;
  const response = await fetch(`${origin}/domakonda`);
  return { status: response.status, html: await response.text() };
}

async function select(html: string, selector: string) {
  const found: { attrs: Record<string, string>; text: string }[] = [];
  await new HTMLRewriter()
    .on(selector, {
      element(element) {
        found.push({ attrs: Object.fromEntries(element.attributes), text: "" });
      },
      text(chunk) {
        const last = found.at(-1);
        if (last) last.text += chunk.text;
      },
    })
    .transform(new Response(html))
    .text();
  return found;
}

test("W4 renders the 5 links in order with href and rel", async () => {
  const { status, html } = await load(() => Response.json(fixture));
  expect(status).toBe(200);

  const links = await select(html, "main a");
  const expected = fixture.groups.flatMap<{ url: string }>((group) => group.links);
  expect(expected).toHaveLength(5);
  expect(links.map((link) => link.attrs.href)).toEqual(
    expected.map((link) => link.url),
  );
  for (const { attrs } of links) {
    expect(attrs.rel).toBe("noopener noreferrer nofollow ugc");
    expect(attrs.target).toBeUndefined();
  }
});

test("renders prices and descriptions only where they exist", async () => {
  const { html } = await load(() => Response.json(fixture));
  const prices = await select(html, "main .price");
  expect(prices).toEqual([]);
  expect(await select(html, "main a p")).toHaveLength(4);
});

test("sets the title and meta description and ships no JavaScript", async () => {
  const { html } = await load(() => Response.json(fixture));
  expect((await select(html, "title"))[0]?.text).toBe("Aravind Domakonda | Links");
  const [meta] = await select(html, 'meta[name="description"]');
  expect(meta?.attrs.content).toBe(fixture.bio);
  expect(await select(html, "script")).toEqual([]);
});

test("does not render a group with no links", async () => {
  const profile = structuredClone(fixture);
  profile.groups[1]!.links = [];
  const { html } = await load(() => Response.json(profile));
  const headings = await select(html, "h2");
  expect(headings.map((heading) => heading.text)).toEqual([
    "Featured project",
    "Find me online",
  ]);
});

test("W5 unknown username is a 404 page", async () => {
  const { status, html } = await load(() =>
    Response.json({ error: "profile_not_found" }, { status: 404 }),
  );
  expect(status).toBe(404);
  expect((await select(html, "h1"))[0]?.text).toBe("Profile not found");
});

test("W5 API failure is a 503 page with no internal detail", async () => {
  const { status, html } = await load(
    () => new Response("secret stack trace", { status: 500 }),
  );
  expect(status).toBe(503);
  expect((await select(html, "h1"))[0]?.text).toBe(
    "This page is unavailable. Try again shortly.",
  );
  expect(html).not.toContain("secret");
  expect(html).not.toContain("API returned");
});

async function expectFavicon(html: string) {
  const icons = await select(html, 'head link[rel="icon"]');
  expect(icons).toHaveLength(1);
  expect(icons[0]?.attrs.href).toBe("/favicon.svg");
  expect(icons[0]?.attrs.type).toBe("image/svg+xml");
}

test("C4 the profile page links one SVG favicon in its head", async () => {
  const { status, html } = await load(() => Response.json(fixture));
  expect(status).toBe(200);
  await expectFavicon(html);
});

test("C5 the 404 and 503 pages link the same favicon", async () => {
  const missing = await load(() =>
    Response.json({ error: "profile_not_found" }, { status: 404 }),
  );
  expect(missing.status).toBe(404);
  await expectFavicon(missing.html);

  const down = await load(() => new Response("down", { status: 500 }));
  expect(down.status).toBe(503);
  await expectFavicon(down.html);
});

test("C6 /favicon.svg is served as a static SVG without calling the API", async () => {
  const before = apiRequests;
  const response = await fetch(`${origin}/favicon.svg`);
  expect(response.status).toBe(200);
  expect(response.headers.get("content-type") ?? "").toStartWith("image/svg+xml");
  expect(await response.text()).toBe(
    await Bun.file(`${webDir}public/favicon.svg`).text(),
  );
  expect(apiRequests).toBe(before);
});

// Tag names of the avatar and the h1 inside main, in document order.
async function avatarAndHeading(html: string) {
  const order: string[] = [];
  const mark = (label: string) => ({
    element(element: HTMLRewriterTypes.Element) {
      order.push(`${label}:${element.tagName}`);
    },
  });
  await new HTMLRewriter()
    .on("main .avatar", mark("avatar"))
    .on("main h1", mark("h1"))
    .transform(new Response(html))
    .text();
  return order;
}

test("C2 the profile page shows one avatar with the initials", async () => {
  const { status, html } = await load(() => Response.json(fixture));
  expect(status).toBe(200);
  const avatars = await select(html, "main .avatar");
  expect(avatars).toHaveLength(1);
  expect(avatars[0]?.text.trim()).toBe("AD");
});

test("C3 the avatar comes before the h1, which still holds the name", async () => {
  const { html } = await load(() => Response.json(fixture));
  const order = await avatarAndHeading(html);
  expect(order.map((entry) => entry.split(":")[0])).toEqual(["avatar", "h1"]);
  expect((await select(html, "main h1"))[0]?.text).toBe("Aravind Domakonda");
});

test("C4 the avatar is decorative and not interactive", async () => {
  const { html } = await load(() => Response.json(fixture));
  const [avatar] = await select(html, "main .avatar");
  expect(avatar?.attrs["aria-hidden"]).toBe("true");
  expect(avatar?.attrs.tabindex).toBeUndefined();
  const [entry] = await avatarAndHeading(html);
  expect(["avatar:div", "avatar:span"]).toContain(entry ?? "");
  expect(await select(html, "a .avatar")).toEqual([]);
  expect(await select(html, "button .avatar")).toEqual([]);
});

test("C5 a blank name renders the page with no avatar", async () => {
  const profile = structuredClone(fixture);
  profile.name = "   ";
  const { status, html } = await load(() => Response.json(profile));
  expect(status).toBe(200);
  expect(await select(html, ".avatar")).toEqual([]);
});

test("C6 the 404 and 503 pages render no avatar", async () => {
  const missing = await load(() =>
    Response.json({ error: "profile_not_found" }, { status: 404 }),
  );
  expect(missing.status).toBe(404);
  expect(await select(missing.html, ".avatar")).toEqual([]);

  const down = await load(() => new Response("down", { status: 500 }));
  expect(down.status).toBe(503);
  expect(await select(down.html, ".avatar")).toEqual([]);
});
