// Behaviour tests for js/carousel.js with a minimal fake DOM and mock timers.
const test = require("node:test");
const assert = require("node:assert");
const { next, init } = require("../js/carousel.js");

class El {
  constructor() {
    this.on = {};
    this.attrs = {};
    this.cls = new Set();
    this.textContent = "";
    this.classList = { toggle: (c, f) => (f ? this.cls.add(c) : this.cls.delete(c)) };
  }
  addEventListener(t, fn) { this.on[t] = fn; }
  setAttribute(k, v) { this.attrs[k] = v; }
  removeAttribute(k) { delete this.attrs[k]; }
  fire(t, e = {}) { this.on[t]({ preventDefault() {}, ...e }); }
}

function setup(reduced = false) {
  const slides = [0, 1, 2, 3].map(() => new El());
  const dots = [0, 1, 2, 3].map(() => new El());
  const prev = new El(), nextBtn = new El(), pause = new El();
  const root = new El();
  root.querySelectorAll = (s) => (s === ".slide" ? slides : dots);
  root.querySelector = (s) => ({ ".pause": pause, ".arrow-prev": prev, ".arrow-next": nextBtn })[s];
  init(root, reduced);
  const active = () => slides.findIndex((s) => s.cls.has("is-active"));
  return { slides, dots, prev, nextBtn, pause, root, active };
}

test("step wraps around both ways", () => {
  assert.strictEqual(next(3, 4, 1), 0);
  assert.strictEqual(next(0, 4, -1), 3);
  assert.strictEqual(next(1, 4, 1), 2);
});

test("2: next/prev buttons wrap", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });
  const c = setup();
  assert.strictEqual(c.active(), 0);
  c.prev.fire("click");
  assert.strictEqual(c.active(), 3);
  c.nextBtn.fire("click");
  assert.strictEqual(c.active(), 0);
  c.nextBtn.fire("click");
  assert.strictEqual(c.active(), 1);
});

test("3: dot click activates slide and sets aria-current", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });
  const c = setup();
  c.dots[2].fire("click");
  assert.strictEqual(c.active(), 2);
  assert.deepStrictEqual(c.dots.map((d) => d.attrs["aria-current"]), [undefined, undefined, "true", undefined]);
});

test("4: advances at 4000 ms, not before", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });
  const c = setup();
  t.mock.timers.tick(3999);
  assert.strictEqual(c.active(), 0);
  t.mock.timers.tick(1);
  assert.strictEqual(c.active(), 1);
  t.mock.timers.tick(4000);
  assert.strictEqual(c.active(), 2);
});

test("5: pause button toggles autoplay, label and aria-pressed", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });
  const c = setup();
  c.pause.fire("click");
  assert.strictEqual(c.pause.textContent, "Play");
  assert.strictEqual(c.pause.attrs["aria-pressed"], "true");
  t.mock.timers.tick(8000);
  assert.strictEqual(c.active(), 0);
  c.pause.fire("click");
  assert.strictEqual(c.pause.textContent, "Pause");
  assert.strictEqual(c.pause.attrs["aria-pressed"], "false");
  t.mock.timers.tick(4000);
  assert.strictEqual(c.active(), 1);
});

test("6: hover pauses, leave resumes unless user paused", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });
  const c = setup();
  c.root.fire("mouseenter");
  t.mock.timers.tick(8000);
  assert.strictEqual(c.active(), 0);
  c.root.fire("mouseleave");
  t.mock.timers.tick(4000);
  assert.strictEqual(c.active(), 1);
  c.pause.fire("click");
  c.root.fire("mouseenter");
  c.root.fire("mouseleave");
  t.mock.timers.tick(8000);
  assert.strictEqual(c.active(), 1);
});

test("7: arrow keys move, other keys do nothing", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });
  const c = setup();
  c.root.fire("keydown", { key: "ArrowRight" });
  assert.strictEqual(c.active(), 1);
  c.root.fire("keydown", { key: "ArrowLeft" });
  c.root.fire("keydown", { key: "ArrowLeft" });
  assert.strictEqual(c.active(), 3);
  c.root.fire("keydown", { key: "Enter" });
  assert.strictEqual(c.active(), 3);
});

test("8: reduced motion: no autoplay, shows Play, manual still works", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });
  const c = setup(true);
  assert.strictEqual(c.pause.textContent, "Play");
  assert.strictEqual(c.pause.attrs["aria-pressed"], "true");
  t.mock.timers.tick(12000);
  assert.strictEqual(c.active(), 0);
  c.nextBtn.fire("click");
  assert.strictEqual(c.active(), 1);
});
