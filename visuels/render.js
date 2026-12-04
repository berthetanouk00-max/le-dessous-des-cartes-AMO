// Génère les PNG (1920×1080) à partir des pages HTML de src/.
// Utilisation : node render.js [nom-de-page ...]
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const src = path.join(__dirname, "src"), out = path.join(__dirname, "png");
const tete = fs.readFileSync(path.join(src, "_tete.html"), "utf8");
const world = fs.readFileSync(require.resolve("world-atlas/countries-50m.json"), "utf8");
const emirats = fs.readFileSync(path.join(src, "emirats.geojson"), "utf8");
const plans = require("./src/plans.js");
const toutes = [...fs.readdirSync(src).filter(f => f.endsWith(".html") && !f.startsWith("_")).map(f => f.replace(".html", "")),
  ...Object.keys(plans)];
const pages = process.argv.slice(2).length ? process.argv.slice(2) : toutes;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.addInitScript(`window.WORLD = ${world}; window.EMIRATS = ${emirats};`);
  page.on("pageerror", e => console.error("  erreur :", e.message));
  fs.mkdirSync(out, { recursive: true });
  for (const nom of pages) {
    const plan = plans[nom];
    const fichier = plan ? "_" + plan.modele + ".html" : nom + ".html";
    let html = fs.readFileSync(path.join(src, fichier), "utf8").replace("<!--#tete-->", tete);
    if (plan) html = html.replace("<body>", `<body><script>window.P = ${JSON.stringify(plan)};</script>`);
    const tmp = path.join(src, `.${nom}.tmp.html`);
    fs.writeFileSync(tmp, html);
    await page.goto("file://" + tmp);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(out, nom + ".png") });
    fs.unlinkSync(tmp);
    console.log("✓", nom);
  }
  await browser.close();
})();
