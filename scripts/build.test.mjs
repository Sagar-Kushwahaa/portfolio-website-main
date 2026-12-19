import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import test from "node:test";
import { profile, sections } from "../src/content/portfolio.js";

const root = new URL("../dist/", import.meta.url);
const read = (file) => readFile(new URL(file, root), "utf8");

test("built homepage contains the public profile and working anchors without JavaScript", async () => {
  const html = await read("index.html");
  const heading = html.match(/<h1[^>]*>([^]*?)<\/h1>/)?.[1];
  assert.ok(heading, "Missing public page heading");
  assert.equal(heading.replace(/<[^>]+>/g, "").trim(), profile.name);
  assert.match(html, /Anna University/);
  assert.match(html, /Aarnica Processing Industries/);
  assert.match(html, /Browser Calculator/);
  assert.ok(html.includes(profile.cvUrl));
  assert.ok(html.includes(profile.portrait));
  assert.doesNotMatch(html, /\/projects\/[^"\s]+\.webp/, "Project images must be requested only near their section");

  for (const id of ["home", "about", "skills", ...sections.map((section) => section.id)]) {
    assert.ok(html.includes(`id="${id}"`), `Missing section ${id}`);
  }
  const criticalFiles = ["favicon.ico", "favicon-32.png", "apple-touch-icon.png", "share.jpg", "404.html"];
  for (const file of criticalFiles) assert.ok((await stat(new URL(file, root))).size > 0, file);
  assert.doesNotMatch(html, /vite\.svg|\.pdf"|to_email/);
});

test("canonical metadata and JSON-LD reflect the public profile", async () => {
  const html = await read("index.html");
  assert.ok(html.includes(`rel="canonical" href="${profile.site}"`));
  assert.ok(html.includes(new URL(profile.socialImage, profile.site).href));
  const match = html.match(/<script type="application\/ld\+json">([^]*?)<\/script>/);
  assert.ok(match, "JSON-LD is missing");
  const schema = JSON.parse(match[1]);
  assert.equal(schema["@type"], "ProfilePage");
  assert.equal(schema.url, profile.site);
  assert.equal(schema.mainEntity["@type"], "Person");
  assert.equal(schema.mainEntity.name, profile.name);
  assert.equal(schema.mainEntity.image, new URL(profile.portrait, profile.site).href);
  assert.deepEqual(schema.mainEntity.sameAs, [profile.linkedin, profile.github]);
});

test("public discovery files contain canonical URLs and exclude CV files", async () => {
  const [sitemap, robots, llms, distNames] = await Promise.all([
    read("sitemap.xml"),
    read("robots.txt"),
    read("llms.txt"),
    readdir(root, { recursive: true }),
  ]);
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((item) => item[1]), [profile.site]);
  assert.ok(robots.includes(`Sitemap: ${profile.site}sitemap.xml`));
  assert.ok(llms.startsWith(`# ${profile.name}\n`));
  for (const section of sections) assert.ok(llms.includes(`${profile.site}#${section.id}`));
  assert.ok(!llms.includes(profile.cvUrl));
  assert.ok(!distNames.some((path) => /(^|\/)(docs|\.renderer)(\/|$)|\.(docx|pdf)$/i.test(path)));
});
