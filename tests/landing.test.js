// Text checks for the dark landing page (index.html + css/style.css). No dependencies.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "css", "style.css"), "utf8");
const count = (re, s = html) => (s.match(re) || []).length;
const section = (id) => html.match(new RegExp(`id="${id}"[\\s\\S]*?</(?:section)>`))?.[0] || "";
const hasText = (s, t) => new RegExp(`>\\s*${t}\\s*<`).test(s);

test("1: header, main, footer, logo, nav links, Log in / Sign up", () => {
  const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] || "";
  assert.ok(header && /<main[\s>]/.test(html) && /<footer[\s>]/.test(html));
  assert.match(header, /class="[^"]*\blogo\b/);
  for (const id of ["gallery", "features", "contact"]) {
    assert.match(header, new RegExp(`<nav[\\s\\S]*href="#${id}"[\\s\\S]*</nav>`));
  }
  assert.ok(hasText(header, "Log in") && hasText(header, "Sign up"));
});

test("2: one h1 inside main, Primary and Secondary action", () => {
  assert.strictEqual(count(/<h1[\s>]/g), 1);
  const main = html.match(/<main[\s\S]*<\/main>/)[0];
  assert.match(main, /<h1[\s>]/);
  assert.ok(hasText(main, "Primary action") && hasText(main, "Secondary action"));
});

test("3: gallery has h2, 4 slides, buttons, only the carousel script, no img", () => {
  const g = section("gallery");
  assert.match(g, /<h2[\s>]/);
  assert.strictEqual(count(/class="slide(?: is-active)?"/g, g), 4);
  assert.strictEqual(count(/<button type="button" class="arrow arrow-(prev|next)"/g, g), 2);
  const dots = g.match(/<div class="dots">[\s\S]*?<\/div>/)[0];
  assert.strictEqual(count(/<button type="button" aria-label="Slide \d"/g, dots), 4);
  assert.strictEqual(count(/<button type="button" class="pause"/g, dots), 1);
  assert.doesNotMatch(html, /<img[\s>]/i);
  const scripts = html.match(/<script[\s\S]*?<\/script>/gi) || [];
  assert.strictEqual(scripts.length, 1);
  assert.match(scripts[0], /^<script\b[^>]*\bsrc="js\/carousel\.js"[^>]*>\s*<\/script>$/);
});

test("4: features has h2 and 3 cards with h3, p, Learn more", () => {
  const f = section("features");
  assert.match(f, /<h2[\s>]/);
  const cards = f.match(/<article class="card"[\s\S]*?<\/article>/g) || [];
  assert.strictEqual(cards.length, 3);
  for (const c of cards) {
    assert.ok(/<h3[\s>]/.test(c) && /<p[\s>]/.test(c) && hasText(c, "Learn more"));
  }
});

test("5: contact CTA has heading, paragraph, Get in touch", () => {
  const c = section("contact");
  assert.ok(/<h2[\s>]/.test(c) && /<p[\s>]/.test(c) && hasText(c, "Get in touch"));
});

test("6: footer has Brand Name, Privacy, Terms, Contact", () => {
  const foot = html.match(/<footer[\s\S]*<\/footer>/)[0];
  assert.match(foot, /Brand Name/);
  for (const t of ["Privacy", "Terms", "Contact"]) assert.ok(hasText(foot, t), t);
});

test("7: no text from the old page", () => {
  assert.doesNotMatch(html, /lumen|lamp|ceramic/i);
});

test("8: --bg is dark and the text is lighter", () => {
  const lightness = (name) => {
    const hex = css.match(new RegExp(`${name}:\\s*#([0-9a-f]{6})`, "i"))[1];
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    return (Math.max(r, g, b) + Math.min(r, g, b)) / 2;
  };
  assert.ok(lightness("--bg") < 0.25);
  assert.match(css, /body\s*{[^}]*color:\s*var\(--ink\)/);
  assert.ok(lightness("--ink") > lightness("--bg"));
});

test("9: no colour literals after :root", () => {
  const rest = css.slice(css.indexOf("}") + 1);
  assert.doesNotMatch(rest, /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i);
});

test("10: 3-column cards, one column at max-width 600px, narrow media query", () => {
  assert.match(css, /\.cards\s*{[^}]*repeat\(3,\s*1fr\)/);
  const mq = css.match(/@media \(max-width:\s*(\d+)px\)\s*{[\s\S]*$/);
  assert.ok(mq && Number(mq[1]) >= 600);
  assert.match(mq[0], /\.cards\s*{[^}]*grid-template-columns:\s*1fr/);
  assert.match(css, /\.bar\s*{[^}]*flex-wrap:\s*wrap/);
  assert.match(css, /\.cta\s*{[^}]*flex-wrap:\s*wrap/);
  for (const m of css.matchAll(/(?<![-\w])width:\s*([\d.]+)(px|rem)/g)) {
    const px = m[2] === "rem" ? m[1] * 16 : Number(m[1]);
    assert.ok(px <= 360, `fixed width ${m[0]} is wider than 360px`);
  }
});

test("11: strip no longer scroll-snaps; reduced-motion block exists", () => {
  const strip = css.match(/\.strip\s*{[^}]*}/)[0];
  assert.doesNotMatch(strip, /overflow-x:\s*auto[^}]*scroll-snap-type|scroll-snap-type[^}]*overflow-x:\s*auto/);
  assert.match(css, /@media \(prefers-reduced-motion:\s*reduce\)\s*{[^}]*transition:\s*none/);
});
