// Luca screen-mockup kit. Every screens/**/screen.html loads this.
// Gallery mode (no hash): shows every state side by side with labels.
// Single mode: screen.html#<state> or #<state>@<scheme> shows one state full-size (used for PNG renders).
(function () {
  const sections = [...document.querySelectorAll("section.screen[data-state]")];
  sections.forEach((s) => {
    const w = document.createElement("div");
    w.className = "state-wrap";
    w.dataset.state = s.dataset.state;
    const l = document.createElement("div");
    l.className = "state-label";
    l.textContent = document.title.replace(/^Luca · /, "") + " · " + s.dataset.state;
    s.replaceWith(w); w.append(l, s);
  });
  const [state, scheme] = decodeURIComponent(location.hash.slice(1)).split("@");
  if (state) {
    document.body.classList.add("single");
    const w = document.querySelector(`.state-wrap[data-state="${state}"]`) || document.querySelector(".state-wrap");
    w.classList.add("show");
  }
  if (scheme) document.documentElement.dataset.theme = scheme;
  // Real screen height (from screen.json render.height) so long screens never clip, on screen and in print/PDF.
  const h = parseInt(document.querySelector('meta[name="luca-screen-height"]')?.content || "844", 10);
  document.querySelectorAll("section.screen").forEach((s) => (s.style.height = h + "px"));
  const st = document.createElement("style");
  st.textContent = `@page{size:390px ${h}px;margin:0}@media print{html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}` +
    (state ? `body.single .screen{width:390px;height:${h}px}` : "");
  document.head.append(st);
  if (window.lucide) lucide.createIcons();
})();
