// Construit blog/articles.json à partir des méditations datées déjà publiées
// dans les deux applications (La Source du Matin – Parole et Prière, Ma course spirituelle).
// Les nouvelles méditations du flux versets-du-blog.json sont ajoutées par la page elle-même.
// Usage : node scripts/construire-blog.js [chemin/vers/recueil.json]
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const verses = file => JSON.parse(/^const VERSES = (\[[\s\S]*?\]);$/m.exec(read(file))[1]);
const key = ref => ref.replace(/\(.*?\)/g, "").normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/^psaumes\b/, "psaume").replace(/^i corinthiens/, "1 corinthiens").replace(/[^a-z0-9:,-]/g, "");

// Thèmes du recueil (facultatif) : référence → thème.
const themes = {}, themeNames = {};
const recueilPath = process.argv[2];
if (recueilPath && fs.existsSync(recueilPath)) {
  const recueil = JSON.parse(fs.readFileSync(recueilPath, "utf8"));
  for (const t of recueil.themes) themeNames[t.id] = t.titre;
  for (const d of recueil.days) if (d.ref && d.theme && themeNames[d.theme]) themes[key(d.ref)] ??= themeNames[d.theme];
}

const articles = [];
for (const [serie, file] of [["matin", "parole-et-lumiere/index.html"], ["course", "ma-course-spirituelle/index.html"]]) {
  const seen = new Set();
  for (const v of verses(file)) {
    if (!v.date || seen.has(v.date)) continue;
    seen.add(v.date);
    const ref = v.ref.trim();
    const version = (ref.match(/\(([^)]+)\)\s*$/) || [])[1] || v.version || "";
    articles.push({
      id: `${v.date}-${serie}`, date: v.date, serie,
      title: (v.accroche || "").trim(), ref: ref.replace(/\s*\([^)]*\)\s*$/, ""), version,
      verse: v.text, meditation: v.reflection, thought: v.thought || "", prayer: v.prayer,
      theme: themes[key(ref)] || ""
    });
  }
}
articles.sort((a, b) => b.date.localeCompare(a.date) || a.serie.localeCompare(b.serie));
fs.writeFileSync(path.join(root, "blog/articles.json"),
  JSON.stringify({ version: 1, themes, articles }, null, 2) + "\n");
console.log(articles.length + " articles, " + Object.keys(themes).length + " versets classés par thème");
