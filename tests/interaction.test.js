// Interaction styles and 360px layout, checked by regex on css/style.css.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const css = fs.readFileSync(path.join(root, "css", "style.css"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Body of the first rule whose selector is exactly `sel`.
const rule = (sel) => (css.match(new RegExp("(?:^|[}\\n])\\s*" + esc(sel) + "\\s*\\{([^}]*)\\}")) || [])[1] || "";

test("1: .btn:hover lifts 1px and sets border-color", () => {
  const r = rule(".btn:hover");
  assert.match(r, /translateY\(-1px\)/);
  assert.match(r, /border-color/);
});

test("2: .card:hover lifts 3px with accent border", () => {
  const r = rule(".card:hover");
  assert.match(r, /translateY\(-3px\)/);
  assert.match(r, /border-color:\s*var\(--accent\)/);
});

test("3: nav a:hover sets a variable background", () => {
  assert.match(rule("nav a:hover"), /background:\s*var\(--[a-z-]+\)/);
});

test("4: focus-visible outlines cover links, buttons, nav links; carousel rule unchanged", () => {
  const r = css.match(/^a:focus-visible[^{]*\{[^}]*\}/m)[0];
  assert.match(r, /\.btn:focus-visible/);
  assert.match(r, /nav a:focus-visible/);
  assert.match(r, /outline:\s*2px solid var\(--accent\)/);
  assert.ok(css.includes(".carousel:focus-visible, .arrow:focus-visible, .dots button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }"));
});

test("5: base button and card define transition; reduced motion disables both", () => {
  assert.match(rule(".btn"), /transition:/);
  assert.match(rule(".card"), /transition:/);
  const m = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"));
  assert.match(m, /\.btn,\s*\.card\s*\{[^}]*transition:\s*none/);
  assert.match(m, /\.btn:hover,\s*\.card:hover\s*\{[^}]*transform:\s*none/);
});

test("6: no raw colours outside :root", () => {
  const rest = css.replace(/:root\s*\{[^}]*\}/, "");
  assert.doesNotMatch(rest, /#[0-9a-f]{3,8}\b|rgba?\(/i);
});

test("7: no fixed width above 360px outside max-width media; 600px block keeps single column", () => {
  const outside = css.replace(/@media \(max-width[^{]*\{(?:[^{}]*\{[^}]*\})*\s*\}/g, "");
  for (const m of outside.matchAll(/(?:^|[;{\s])(?:min-)?width:\s*([\d.]+)(px|rem|em)/g)) {
    const px = m[2] === "px" ? +m[1] : +m[1] * 16;
    assert.ok(px <= 360, `fixed width ${m[0].trim()}`);
  }
  assert.match(css, /@media \(max-width: 600px\)\s*\{[^@]*\.cards\s*\{\s*grid-template-columns:\s*1fr/);
});

test("8: index.html has a device-width viewport", () => {
  assert.match(html, /<meta[^>]*name="viewport"[^>]*width=device-width/i);
});
