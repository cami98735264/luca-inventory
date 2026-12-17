// Luca screen-mockup kit. Every screens/**/screen.html loads this.
// Gallery mode (no hash): shows every state side by side with labels.
// Single mode: screen.html#<state>, #<state>@<scheme>, #<state>@dark or #<state>@<scheme>.dark shows one state full-size (used for PNG renders).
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
  // #<state>@<scheme>, #<state>@dark, #<state>@<scheme>.dark ; sections with class "mode-dark" are always dark.
  const [state, look = ""] = decodeURIComponent(location.hash.slice(1)).split("@");
  const parts = look.split(".").filter(Boolean);
  const scheme = parts.find((p) => p !== "dark");
  if (parts.includes("dark")) document.documentElement.dataset.mode = "dark";
  document.querySelectorAll("section.screen.mode-dark").forEach((s) => (s.dataset.mode = "dark"));
  if (state) {
    document.body.classList.add("single");
    const w = document.querySelector(`.state-wrap[data-state="${state}"]`) || document.querySelector(".state-wrap");
    w.classList.add("show");
  }
  if (scheme) document.documentElement.dataset.theme = scheme;
  // Real screen height (from screen.json render.height) so long screens never clip, on screen and in print/PDF.
  const h = parseInt(document.querySelector('meta[name="luca-screen-height"]')?.content || "844", 10);
  document.querySelectorAll("section.screen").forEach((s) => (s.style.height = (s.dataset.height || h) + "px"));
  const st = document.createElement("style");
  st.textContent = `@page{size:390px ${h}px;margin:0}@media print{html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}` +
    (state ? `body.single .screen{width:390px;height:${document.querySelector(`section.screen[data-state="${state}"]`)?.dataset.height || h}px}` : "");
  document.head.append(st);
  if (window.lucide) lucide.createIcons();
})();

// ---------- Clickable prototype (open any screen.html with ?proto, e.g. 01-bienvenida/screen.html?proto#default).
// Data comes from screen.json (CTAs + "prototype" hotspots), injected by scripts/build-screens.mjs.
// ?proto&hints outlines every hotspot (or press H). ?proto&audit lists CTAs with no matching element.
(function () {
  const q = new URLSearchParams(location.search);
  const dataEl = document.getElementById("luca-proto");
  if (!q.has("proto") || !dataEl) return;
  const D = JSON.parse(dataEl.textContent);
  const [rawState, look = ""] = decodeURIComponent(location.hash.slice(1)).split("@");
  const state = rawState || D.states[0];
  const qs = new URLSearchParams(q); qs.delete("t");
  const keep = (href) => href.replace("?proto", "?" + qs.toString()).replace(/(#[^@]*)$/, "$1" + (look ? "@" + look : ""));
  const go = (href) => (location.href = keep(href));
  // A state change is a real navigation (new ?t=), not a reload, so the View Transition below can animate it.
  const goState = (st) => { location.assign(location.pathname + location.search.replace(/&t=[^&]*/g, "") + "&t=" + Date.now().toString(36) + "#" + st + (look ? "@" + look : "")); };
  if (!rawState) { goState(state); return; }
  document.body.classList.add("single", "proto");
  const sec = document.querySelector(`.state-wrap.show section.screen`) || document.querySelector("section.screen");
  // Motion (decision 0017, kit.css): cross-document View Transitions between states and screens; the visible sheet,
  // scrim and toast get their own names so they slide/fade instead of crossfading with the page.
  const vt = document.createElement("style"); vt.textContent = "@view-transition{navigation:auto}"; document.head.append(vt);
  [["m-sheet", ".sheet"], ["m-scrim", ".scrim"], ["m-toast", ".toast"]].forEach(([n, sel]) => { const el = sec.querySelector(sel); if (el) el.style.viewTransitionName = n; });
  const norm = (t) => (t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  const textOf = (el) => norm((el.getAttribute("aria-label") || "") + " " + el.textContent);
  const CLICKABLE = ".budget,.hbar,.legal u,button,a,[role=radio],[role=switch],[role=checkbox],.mi,.src,.tx,.opt,.scheme,.chip,.link,.alink,.tab,.voice-btn,.icon-btn,.ghost-btn,.notif,.avatar,.check,.engine,.insight .action";
  const live = (list) => list.filter((el) => !el.closest('.is-loading [aria-hidden="true"]')); // skeleton placeholders are never tappable (decision 0016)
  const els = live([...sec.querySelectorAll(CLICKABLE)]);
  const toast = (msg) => {
    const t = document.createElement("div"); t.className = "toast proto-toast"; t.textContent = msg;
    sec.append(t); setTimeout(() => { t.classList.add("m-out"); setTimeout(() => t.remove(), 200); }, 2200);
  };
  const ALIAS = { campana: '[aria-label="Notificaciones"]', avatar: ".avatar", "boton de voz": ".voice-btn", "fila de movimiento": ".tx",
    volver: '[aria-label="Volver"]', cerrar: '[aria-label="Cerrar"]', "etiqueta de ia": ".engine", "tarjeta de cuenta": ".content > .card", "terminos / politica de privacidad": ".legal u", esquema: ".scheme", "barra de categoria": ".hbar",
    presupuesto: ".budget", aviso: ".notif-row, .notif" };
  const find = (label, exact) => {
    const base = norm(label.replace(/\(.*?\)/g, ""));
    if (ALIAS[base]) return exact ? [] : live([...sec.querySelectorAll(ALIAS[base])]);
    const alts = base.split(" / ").map((a) => a.split(" · ").map((p) => p.trim()).filter((p) => p.length > 1));
    const ok = (t, p) => p.includes(" n ") ? new RegExp("^" + p.replace(/ n /g, " \\d+ ") + (exact ? "$" : "")).test(t) : exact ? t === p : t.includes(p);
    const hits = els.filter((el) => !el.dataset.protoBound && alts.some((parts) => exact
      ? parts.length === 1 && ok(textOf(el), parts[0])
      : parts.every((p) => ok(textOf(el), p))));
    // most specific first: drop hits that contain another hit
    return hits.filter((h) => !hits.some((o) => o !== h && h.contains(o)));
  };
  const bind = (el, fn, why) => {
    if (el.dataset.protoBound) return; el.dataset.protoBound = "1"; el.classList.add("proto-hot"); el.title = why;
    el.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); if (el.disabled) return; fn(); }, true);
  };
  const act = (h) => () => {
    if (h.go === "back") return history.length > 1 ? history.back() : null;
    if (h.go?.startsWith("state:")) return goState(h.go.slice(6));
    if (h.go?.startsWith("toast:")) return toast(h.go.slice(6));
    if (h.href) return go(h.href);
  };
  // 1. explicit hotspots for this state
  for (const h of D.hotspots) {
    if (h.state && h.state !== state) continue;
    if (h.after) { setTimeout(act(h), h.after); continue; }
    const targets = h.selector ? live([...sec.querySelectorAll(h.selector)]) : find(h.match);
    targets.forEach((el) => bind(el, act(h), h.go));
  }
  // 2. CTAs from screen.json: exact text matches first (buttons), then "contains" matches (rows), longest labels first
  const fnFor = (c) => {
    if (c.href) return () => go(c.href);
    if (c.to === "back") return () => (history.length > 1 ? history.back() : null);
    if (c.to === "self") {
      const m = c.note.match(/(?:→|Switches to|Shows)\s+([a-z0-9-]+)/);
      const next = m && D.states.includes(m[1]) ? m[1] : D.states[(D.states.indexOf(state) + 1) % D.states.length];
      return () => goState(next);
    }
    if (c.to.startsWith("system:")) return () => toast("En la app real se abriría: " + c.to.slice(7).replace(/-/g, " "));
    return () => toast("Abre lo que tocaste (" + c.label + ")");
  };
  const ctas = D.ctas.filter((c) => c.to !== "tabs").sort((a, b) => norm(b.label.replace(/\(.*?\)/g, "")).length - norm(a.label.replace(/\(.*?\)/g, "")).length);
  const done = new Set();
  for (const exact of [true, false]) for (const c of ctas) {
    if (done.has(c)) continue;
    const found = find(c.label, exact);
    if (found.length) { done.add(c); found.forEach((el) => bind(el, fnFor(c), c.to)); }
  }
  const unmatched = ctas.filter((c) => !done.has(c)).map((c) => c.label);
  // 3. tab bar and voice button go to the top-level screens
  sec.querySelectorAll(".tabbar .tab").forEach((el) => { const href = D.tabs[el.textContent.replace(/\u00ad/g, "").trim()]; if (href) bind(el, () => go(href), "tab"); });
  sec.querySelectorAll(".voice-btn").forEach((el) => bind(el, () => go(D.tabs["Cuéntale a Luca"]), "voz"));
  // 4. facilitator aids
  const hints = () => document.body.classList.toggle("proto-hints");
  if (q.has("hints")) hints();
  document.addEventListener("keydown", (e) => { if (e.key === "h" || e.key === "H") hints(); });
  if (q.has("audit")) { const pre = document.createElement("pre"); pre.id = "proto-audit"; pre.textContent = JSON.stringify({ id: D.id, state, unmatched }); document.body.append(pre); }
  const fit = () => { const z = Math.min(1, innerWidth / 390); sec.style.zoom = z < 1 ? z : ""; };
  fit(); addEventListener("resize", fit);
})();
