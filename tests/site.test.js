// Checks every page and stylesheet of the site. No dependencies: node's own test runner.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const pages = fs.readdirSync(root).filter((name) => name.endsWith(".html"));

test("the site has an index page", () => {
  assert.ok(pages.includes("index.html"));
});

for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), "utf8");

  test(`${page}: language, title, viewport`, () => {
    assert.match(html, /<html[^>]*\blang="[a-z-]+"/i);
    assert.match(html, /<title>[^<]+<\/title>/i);
    assert.match(html, /<meta[^>]*name="viewport"/i);
  });

  test(`${page}: files it links to exist`, () => {
    const refs = [...html.matchAll(/(?:href|src)="([^"#:]+)"/g)].map((m) => m[1]);
    for (const ref of refs) {
      assert.ok(fs.existsSync(path.join(root, ref)), `${page} links to a missing file: ${ref}`);
    }
  });

  test(`${page}: in-page links point at an element with that id`, () => {
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    for (const anchor of anchors) {
      assert.ok(ids.has(anchor), `${page} links to #${anchor} but no element has that id`);
    }
  });
}

test("stylesheets have balanced braces", () => {
  const dir = path.join(root, "css");
  for (const name of fs.readdirSync(dir).filter((n) => n.endsWith(".css"))) {
    const css = fs.readFileSync(path.join(dir, name), "utf8");
    const open = (css.match(/{/g) || []).length;
    const close = (css.match(/}/g) || []).length;
    assert.strictEqual(open, close, `${name} has unbalanced braces`);
  }
});

test("css/style.css defines the colour variables the rules use", () => {
  const css = fs.readFileSync(path.join(root, "css", "style.css"), "utf8");
  const defined = new Set([...css.matchAll(/(--[a-z-]+)\s*:/g)].map((m) => m[1]));
  for (const used of css.matchAll(/var\((--[a-z-]+)\)/g)) {
    assert.ok(defined.has(used[1]), `${used[1]} is used but never defined`);
  }
});