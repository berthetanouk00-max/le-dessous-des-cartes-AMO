// Outil de dessin de cartes (d3-geo + données Natural Earth via world-atlas).
// window.WORLD est injecté par render.js.
const NS = "http://www.w3.org/2000/svg";
const PAYS = { EAU: "784", ARABIE: "682", OMAN: "512", QATAR: "634", IRAN: "364", IRAK: "368",
  KOWEIT: "414", BAHREIN: "048", YEMEN: "887", JORDANIE: "400", EGYPTE: "818", ISRAEL: "376",
  SYRIE: "760", TURQUIE: "792", PAKISTAN: "586", AFGHANISTAN: "004", INDE: "356", CHINE: "156",
  JAPON: "392", COREE: "410", SOUDAN: "729", ERYTHREE: "232", DJIBOUTI: "262", SOMALIE: "706", ETHIOPIE: "231" };

function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.appendChild(e);
  return e;
}

// Relief simulé : bruit fractal éclairé, teinté couleur sable
function defsRelief(svg) {
  const defs = el("defs", {}, svg);
  const f = el("filter", { id: "relief", x: 0, y: 0, width: "100%", height: "100%" }, defs);
  el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.0035", numOctaves: 6, seed: 7, result: "bruit" }, f);
  const light = el("feDiffuseLighting", { in: "bruit", surfaceScale: 9, diffuseConstant: 1.05, "lighting-color": "#fff", result: "lum" }, f);
  el("feDistantLight", { azimuth: 315, elevation: 48 }, light);
  el("feComposite", { in: "lum", in2: "SourceGraphic", operator: "arithmetic", k1: 1, k2: 0, k3: 0, k4: 0 }, f);
  return defs;
}

function dessinerCarte(svg, opts) {
  const W = 1920, H = 1080;
  const topo = window.WORLD;
  const pays = topojson.feature(topo, topo.objects.countries).features;
  const proj = d3.geoMercator().fitExtent([[0, 0], [W, H]], { type: "MultiPoint", coordinates: [
    [opts.ouest, opts.sud], [opts.est, opts.nord]] });
  const path = d3.geoPath(proj);
  defsRelief(svg);

  el("rect", { width: W, height: H, fill: "var(--mer)" }, svg);
  const g = el("g", {}, svg);
  for (const p of pays) {
    const couleur = (opts.couleurs || {})[p.id] || "var(--sable)";
    el("path", { d: path(p), fill: couleur, stroke: "rgba(255,255,255,.55)", "stroke-width": 1.5 }, g);
  }
  // couche de relief par-dessus les terres
  const relief = el("g", { opacity: 0.45, style: "mix-blend-mode:multiply" }, svg);
  for (const p of pays) el("path", { d: path(p), fill: "#fff", filter: "url(#relief)" }, relief);

  const P = (lon, lat) => proj([lon, lat]);
  for (const m of opts.mers || []) {
    const [x, y] = P(m.lon, m.lat);
    const t = el("text", { x, y, class: "lbl-mer", "font-size": m.taille || 34, transform: `rotate(${m.angle || 0} ${x} ${y})`, "text-anchor": "middle" }, svg);
    t.textContent = m.nom;
  }
  for (const n of opts.pays || []) {
    const [x, y] = P(n.lon, n.lat);
    n.nom.split("\n").forEach((ligne, i) => {
      const t = el("text", { x, y: y + i * (n.taille || 46) * 1.1, class: "lbl-pays", "font-size": n.taille || 46, "text-anchor": "middle" }, svg);
      t.textContent = ligne;
    });
  }
  for (const v of opts.villes || []) {
    const [x, y] = P(v.lon, v.lat);
    if (v.capitale) el("rect", { x: x - 13, y: y - 13, width: 26, height: 26, fill: "#fff", stroke: "rgba(0,0,0,.25)", "stroke-width": 3 }, svg);
    else el("circle", { cx: x, cy: y, r: 13, fill: "#fff", stroke: "rgba(0,0,0,.25)", "stroke-width": 3 }, svg);
    const dx = v.dx ?? 24, dy = v.dy ?? 14;
    const t = el("text", { x: x + dx, y: y + dy, class: "lbl", "font-size": v.taille || 48, "text-anchor": v.ancre || "start" }, svg);
    t.textContent = v.nom;
  }
  return P;
}
