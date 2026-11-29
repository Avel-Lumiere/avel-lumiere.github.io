function prepareVersePublication(files, date, source, course) {
  const start = "2026-12-01";
  const feedPath = "versets-du-blog.json";
  const fields = ["title", "reference", "verse", "translation", "meditation", "thought", "prayer"];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < start) throw Error("Date de diffusion invalide");
  for (const post of [source, course]) {
    if (post?.date !== date || fields.some(key => typeof post[key] !== "string" || !post[key].trim())) {
      throw Error("Publication du blog incomplète");
    }
  }
  const normalized = value => value.normalize("NFD").replace(/\(extrait\)/gi, "").replace(/[^a-z0-9]/gi, "").toLowerCase();
  if (normalized(source.reference) === normalized(course.reference) || normalized(source.verse) === normalized(course.verse)) {
    throw Error("Les applications doivent recevoir deux versets différents");
  }
  const pick = post => Object.fromEntries(fields.map(key => [key, post[key]]));
  const daily = { date, source: pick(source), course: pick(course) };
  const feed = JSON.parse(files[feedPath]);
  if (feed.version !== 1 || !Array.isArray(feed.entries)) throw Error("Format du flux invalide");
  const prior = feed.entries.find(entry => entry.date === date);
  if (prior && JSON.stringify(prior) !== JSON.stringify(daily)) throw Error("Ce jour est déjà diffusé avec un autre texte");
  if (!prior) feed.entries.push(daily);
  feed.entries.sort((a, b) => b.date.localeCompare(a.date));

  const result = { [feedPath]: JSON.stringify(feed, null, 2) + "\n" };
  for (const [series, path, indent] of [
    ["source", "parole-et-lumiere/index.html", 2],
    ["course", "ma-course-spirituelle/index.html"]
  ]) {
    const post = daily[series];
    const record = {
      date, ref: post.reference, version: post.translation, text: post.verse,
      reflection: post.meditation, thought: post.thought, prayer: post.prayer,
      accroche: post.title, fromBlog: true
    };
    // Les deux applications Android en circulation lisent la liste intégrée.
    // Celle du matin attend un crochet fermant sur sa propre ligne.
    // Celle de la course attend une liste JSON sur une seule ligne.
    const pattern = /^const VERSES = (\[[\s\S]*?\]);$/m;
    const sourceHtml = files[path];
    const match = pattern.exec(sourceHtml);
    if (!match) throw Error("Liste de versets introuvable : " + path);
    const values = JSON.parse(match[1]);
    if (!Array.isArray(values)) throw Error("Liste de versets invalide : " + path);
    const saved = values.find(entry => entry.date === date && entry.fromBlog);
    if (saved && JSON.stringify(saved) !== JSON.stringify(record)) throw Error("Un autre texte est déjà diffusé : " + path);
    const previous = values.filter(entry => entry.date !== date);
    const encoded = JSON.stringify([record, ...previous], null, indent).replace(/</g, "\\u003c");
    result[path] = sourceHtml.replace(pattern, () => "const VERSES = " + encoded + ";");
  }
  return Object.fromEntries(Object.entries(result).filter(([path, text]) => files[path] !== text));
}
