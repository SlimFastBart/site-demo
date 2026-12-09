// Gallery carousel: plain vanilla JS, no dependencies.
function next(index, count, dir) {
  return (index + dir + count) % count;
}

function init(root, reducedMotion) {
  const slides = [...root.querySelectorAll(".slide")];
  const dots = [...root.querySelectorAll(".dots button:not(.pause)")];
  const pauseBtn = root.querySelector(".pause");
  let index = 0;
  let userPaused = reducedMotion;
  let hover = false;
  let timer = null;

  function show(n) {
    index = n;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === n));
    dots.forEach((d, k) => {
      if (k === n) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
  }

  // (Re)start the 4 s timer only when nothing pauses it.
  function sync() {
    clearInterval(timer);
    timer = null;
    if (!userPaused && !hover) timer = setInterval(() => show(next(index, slides.length, 1)), 4000);
  }

  function go(n) {
    show(n);
    sync();
  }

  function renderPause() {
    pauseBtn.textContent = userPaused ? "Play" : "Pause";
    pauseBtn.setAttribute("aria-pressed", String(userPaused));
  }

  root.querySelector(".arrow-prev").addEventListener("click", () => go(next(index, slides.length, -1)));
  root.querySelector(".arrow-next").addEventListener("click", () => go(next(index, slides.length, 1)));
  dots.forEach((d, k) => d.addEventListener("click", () => go(k)));
  pauseBtn.addEventListener("click", () => {
    userPaused = !userPaused;
    renderPause();
    sync();
  });
  root.addEventListener("mouseenter", () => { hover = true; sync(); });
  root.addEventListener("mouseleave", () => { hover = false; sync(); });
  root.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    go(next(index, slides.length, e.key === "ArrowRight" ? 1 : -1));
  });

  show(0);
  renderPause();
  sync();
}

if (typeof document !== "undefined") {
  const root = document.querySelector(".carousel");
  if (root) init(root, matchMedia("(prefers-reduced-motion: reduce)").matches);
}

if (typeof module !== "undefined") module.exports = { next, init };
